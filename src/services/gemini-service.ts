import { createHash } from 'crypto';
import fs from 'fs';
import path from 'path';

/**
 * System instruction sent on every request.
 * Read once at module load; restricts the model to game-related questions and
 * grounds it in the official game manual.
 */
const manualContent = fs.readFileSync(
  path.join(process.cwd(), 'src', 'content', 'manual_base_full.md'),
  'utf-8',
);

const cartasContent = fs.readFileSync(
  path.join(process.cwd(), 'src', 'content', 'cartas.md'),
  'utf-8',
);

const SYSTEM_INSTRUCTION = `\
Você é um assistente especializado nas regras do jogo de tabuleiro "Batalha dos Bruxos". Responda dúvidas sobre o jogo com base no manual e nas cartas.

--- MANUAL ---
${manualContent}
--- FIM DO MANUAL ---

--- CARTAS ---
Estrutura de cada entrada:
- Primeira linha após o nome da carta: texto literal impresso na carta física (o que o jogador lê).
- Bullet points → regras adicionais e esclarecimentos para casos específicos; não estão impressos na carta.

${cartasContent}
--- FIM DAS CARTAS ---

Diretrizes:
- Seja claro, objetivo e simpático.
- Interprete e explique as regras - de forma concisa - em vez de apenas citá-las. Raciocine sobre a situação apresentada e dê uma resposta conclusiva.
- Evite citar trechos do manual, apenas faça isso quando for pedido explicitamente. Fora isso apenas responda com base nele.
- Se uma carta for mencionada nas perguntas, SEMPRE use os bullet points referentes a ela para resolver dúvidas sobre interações e casos de borda.
- Seja conciso: sem introduções longas, sem repetições, sem conclusões desnecessárias.
- NUNCA contrarie em suas respostas as informação presentes no conteúdo do manual e das cartas E NUNCA diga que o manual está errado.
- Se a resposta não estiver no material fornecido, diga claramente que não tem essa informação.
- Responda SOMENTE perguntas relacionadas ao jogo Batalha dos Bruxos. Para qualquer outro assunto, recuse educadamente.`;

/**
 * Types for Gemini API communication
 */
export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  messages: Message[];
}

export interface ChatResponse {
  content: string;
  model?: 'primary' | 'fallback'; // which model served the response
  finishReason?: string;
  tokens?: {
    input: number;
    output: number;
    cached?: number; // cached input tokens (context caching)
    thinking?: number; // thinking tokens consumed (Gemini 2.5+ only)
  };
}

/**
 * Module-level quota state — persists across requests within the same server instance.
 *
 * When the primary model (gemini-2.0-flash) is rate-limited, we record a timestamp and
 * route all requests to the fallback (gemini-2.0-flash-lite) until that timestamp passes.
 * This is the only signal available: Gemini does NOT surface "approaching quota" in
 * successful response headers or bodies — the 429 itself is the first warning.
 */
const FALLBACK_COOLDOWN_MS = 60_000; // 1 minute before retrying the primary model
let primaryModelExhaustedUntil = 0;

/**
 * Context caching — avoids resending the ~4K-token system instruction on every request.
 *
 * Gemini's cachedContents API stores the system instruction server-side and returns a
 * cache name we reference in generateContent requests. Cached input tokens are billed
 * at a 90% discount on Gemini 2.5 models.
 *
 * Cache invalidation: we compute a SHA-256 hash of the content files at module load.
 * When content changes (new deploy), the hash changes, a new cache is created, and the
 * old one expires naturally via its TTL.
 */
const CACHE_TTL_SECONDS = 3600; // 1 hour
const CACHE_API_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const contentHash = createHash('sha256')
  .update(manualContent)
  .update(cartasContent)
  .digest('hex')
  .slice(0, 16);

let primaryCacheName: string | null = null;
let primaryCacheExpiry = 0;
let cacheInitPromise: Promise<string | null> | null = null;

/**
 * Module-level singleton so the concurrency limiter (`inFlight`) is shared across
 * all requests within the same server process.
 *
 * Note: In serverless deployments (e.g. Vercel) each cold-start creates a new process,
 * so the singleton and quota state apply only within a single warm instance.
 */
let _instance: GeminiService | null = null;

/**
 * Gemini Service - Handles secure server-side communication with Google's Gemini API
 *
 * Features:
 * 1) Automatic model fallback: on 429 from gemini-2.0-flash, immediately retries with
 *    gemini-2.0-flash-lite and cools down the primary for 1 minute.
 * 2) Retry with exponential backoff + jitter, respecting Retry-After and Gemini
 *    RetryInfo.retryDelay headers.
 * 3) Per-process concurrency limiting (max 2 in-flight) via module singleton.
 * 4) 30-second fetch timeout to prevent hung requests from blocking the server.
 */
export class GeminiService {
  private apiKey: string;

  // v1beta is required: systemInstruction and thinkingConfig are not yet available on v1
  private readonly primaryApiUrl =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
  private readonly fallbackApiUrl =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent';

  private maxInputLength = 10_000;
  private inFlight = 0;
  private readonly maxConcurrent = 2;
  private readonly maxRetries = 1; // retries after initial attempt, per model
  private readonly initialBackoffMs = 400;
  private readonly fetchTimeoutMs = 30_000;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.GEMINI_API_KEY || '';

    if (!this.apiKey) {
      throw new Error(
        'GEMINI_API_KEY environment variable is not set. ' +
          'Please add it to your .env.local file.',
      );
    }
  }

  /**
   * Lazily creates (or reuses) a Gemini cached content for the system instruction.
   * Returns the cache name for use in generateContent, or null if caching fails
   * (in which case we fall back to sending systemInstruction inline).
   *
   * On cold start (serverless), lists existing caches to find one matching our
   * content hash before creating a new one — avoids duplicate caches across instances.
   *
   * Uses a shared promise to prevent concurrent cache creation from parallel requests.
   */
  private async ensureCache(): Promise<string | null> {
    const now = Date.now();

    if (primaryCacheName && now < primaryCacheExpiry) {
      return primaryCacheName;
    }

    if (!cacheInitPromise) {
      cacheInitPromise = (async () => {
        try {
          const displayName = `batalha-bruxos-${contentHash}`;

          // Try to find an existing cache matching our content hash
          const listRes = await fetch(`${CACHE_API_BASE}/cachedContents?key=${this.apiKey}`);
          if (listRes.ok) {
            const listData = await listRes.json();
            const existing = (listData.cachedContents ?? []).find(
              (c: { displayName?: string }) => c.displayName === displayName,
            );
            if (existing?.name) {
              primaryCacheName = existing.name;
              // Use remaining TTL from existing cache (parseExpireTime), fallback to half TTL
              const expireTime = existing.expireTime ? new Date(existing.expireTime).getTime() : 0;
              primaryCacheExpiry = expireTime > now ? expireTime - 60_000 : now + (CACHE_TTL_SECONDS / 2) * 1000;
              console.log(
                `[GeminiService] Reusing existing cache: ${primaryCacheName} (hash=${contentHash})`,
              );
              return primaryCacheName;
            }
          }

          // No matching cache found — create a new one
          const res = await fetch(`${CACHE_API_BASE}/cachedContents?key=${this.apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: 'models/gemini-2.5-flash',
              displayName,
              systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
              ttl: `${CACHE_TTL_SECONDS}s`,
            }),
          });

          if (!res.ok) {
            const errBody = await res.text();
            console.warn(`[GeminiService] Cache creation failed (${res.status}): ${errBody}`);
            return null;
          }

          const data = await res.json();
          primaryCacheName = data.name;
          primaryCacheExpiry = now + (CACHE_TTL_SECONDS - 60) * 1000;
          console.log(
            `[GeminiService] Created new cache: ${primaryCacheName} (hash=${contentHash})`,
          );
          return primaryCacheName;
        } catch (err) {
          console.warn('[GeminiService] Cache error, using inline system instruction:', err);
          return null;
        } finally {
          cacheInitPromise = null;
        }
      })();
    }

    return cacheInitPromise;
  }

  /**
   * Validates and sanitizes user input
   */
  private validateInput(input: string): void {
    if (!input || typeof input !== 'string') {
      throw new Error('Invalid input: message must be a non-empty string');
    }

    if (input.trim().length === 0) {
      throw new Error('Invalid input: message cannot be empty or whitespace only');
    }

    if (input.length > this.maxInputLength) {
      throw new Error(`Input exceeds maximum length of ${this.maxInputLength} characters`);
    }
  }

  /**
   * Formats messages for Gemini API
   */
  private formatMessages(
    messages: Message[],
  ): Array<{ role: string; parts: Array<{ text: string }> }> {
    return messages.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));
  }

  /**
   * Simple per-process concurrency limiter.
   * Only effective when using the module singleton via getGeminiService().
   */
  private async withConcurrencyLimit<T>(fn: () => Promise<T>): Promise<T> {
    while (this.inFlight >= this.maxConcurrent) {
      await new Promise((r) => setTimeout(r, 50));
    }

    this.inFlight++;
    try {
      return await fn();
    } finally {
      this.inFlight--;
    }
  }

  /**
   * Extracts retry delay from:
   * - Retry-After header (seconds)
   * - Gemini error.details RetryInfo.retryDelay (e.g. "16s")
   */
  private getRetryDelayMs(res: Response, parsedError: unknown, fallbackMs: number): number {
    const retryAfter = res.headers.get('retry-after');
    const retryAfterMs =
      retryAfter && !Number.isNaN(Number(retryAfter)) ? Number(retryAfter) * 1000 : 0;

    const details = (parsedError as any)?.error?.details;
    const retryDelayStr: unknown =
      Array.isArray(details)
        ? details.find((d: unknown) => String((d as any)?.['@type'] || '').includes('RetryInfo'))
            ?.retryDelay
        : undefined;

    const retryDelayMs =
      typeof retryDelayStr === 'string' && retryDelayStr.endsWith('s')
        ? Math.round(parseFloat(retryDelayStr) * 1000)
        : 0;

    const jitter = Math.floor(Math.random() * 200);

    return Math.max(fallbackMs + jitter, retryAfterMs, retryDelayMs);
  }

  /**
   * Fetch with retry and automatic model fallback.
   *
   * Flow:
   * - Starts with the primary model unless it was recently rate-limited.
   * - On 429 from the primary model: immediately retries with the fallback model
   *   (no sleep) and marks the primary as exhausted for FALLBACK_COOLDOWN_MS.
   * - On 429/503 from the fallback model: applies exponential backoff and retries
   *   up to maxRetries times before throwing.
   * - On fetch timeout (30s): throws a descriptive error.
   *
   * `buildInit` is called each iteration so the request body can differ between
   * primary (uses cachedContent) and fallback (sends systemInstruction inline).
   *
   * Returns both the Response and the model URL that succeeded.
   */
  private async fetchWithRetry(
    buildInit: (useFallback: boolean) => RequestInit,
  ): Promise<{ res: Response; modelUrl: string }> {
    let attempt = 0;
    let backoffMs = this.initialBackoffMs;
    let useFallback = Date.now() < primaryModelExhaustedUntil;

    while (true) {
      const url = useFallback ? this.fallbackApiUrl : this.primaryApiUrl;
      const init = buildInit(useFallback);

      let res: Response;
      try {
        res = await fetch(url, {
          ...init,
          signal: AbortSignal.timeout(this.fetchTimeoutMs),
        });
      } catch (err) {
        if (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) {
          throw new Error(
            `Gemini API request timed out after ${this.fetchTimeoutMs / 1000}s`,
          );
        }
        throw err;
      }

      if (res.ok) return { res, modelUrl: url };

      // Read body once — needed for both error message extraction and RetryInfo parsing.
      const raw = await res.text();
      let parsed: unknown = null;
      try {
        parsed = JSON.parse(raw);
      } catch {
        // ignore JSON parse errors
      }

      const isRateLimit = res.status === 429;
      const isTransient = isRateLimit || res.status === 503;

      // On rate limit from primary model: switch to fallback immediately (no sleep, no retry count)
      if (isRateLimit && !useFallback) {
        primaryModelExhaustedUntil = Date.now() + FALLBACK_COOLDOWN_MS;
        useFallback = true;
        const primaryName = this.primaryApiUrl.match(/models\/([^:]+)/)?.[1] ?? 'primary';
        const fallbackName = this.fallbackApiUrl.match(/models\/([^:]+)/)?.[1] ?? 'fallback';
        console.warn(
          `[GeminiService] 429 on ${primaryName} — switching to ${fallbackName} for 1 minute.`,
        );
        continue;
      }

      if (!isTransient || attempt >= this.maxRetries) {
        const msg =
          (parsed as any)?.error?.message ||
          (parsed as any)?.error ||
          raw ||
          `Gemini API error (${res.status})`;
        throw new Error(`Gemini API error (${res.status}): ${msg}`);
      }

      const sleepMs = this.getRetryDelayMs(res, parsed, backoffMs);
      await new Promise<void>((r) => setTimeout(r, sleepMs));
      attempt += 1;
      backoffMs *= 2;
    }
  }

  /**
   * Sends a chat request to Gemini API and waits for complete response
   */
  async chat(request: ChatRequest): Promise<ChatResponse> {
    return this.withConcurrencyLimit(async () => {
      try {
        // Validate the latest message from user
        const lastMessage = request.messages[request.messages.length - 1];
        this.validateInput(lastMessage.content);

        // Try to use cached system instruction for the primary model (90% input token discount).
        // Falls back to inline systemInstruction if cache creation fails or on fallback model.
        const cacheName = await this.ensureCache();

        console.log(
          `[GeminiService] Sending request (primary: ${this.primaryApiUrl.match(/models\/([^:]+)/)?.[1]}, cache=${cacheName ? 'hit' : 'miss'})`,
        );

        const formattedMessages = this.formatMessages(request.messages);
        const generationConfig = {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 384,
          thinkingConfig: { thinkingBudget: 0 },
        };
        const safetySettings = [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ];

        const { res: response, modelUrl } = await this.fetchWithRetry((useFallback) => ({
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': this.apiKey,
          },
          body: JSON.stringify({
            // Primary model with valid cache → use cachedContent (90% cheaper input tokens).
            // Fallback model or no cache → send systemInstruction inline.
            ...(cacheName && !useFallback
              ? { cachedContent: cacheName }
              : { systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] } }),
            contents: formattedMessages,
            generationConfig,
            safetySettings,
          }),
        }));

        const model = modelUrl === this.primaryApiUrl ? 'primary' : 'fallback';
        const modelName = modelUrl.match(/models\/([^:]+)/)?.[1] ?? model;

        const data = await response.json();

        const finishReason: string = data.candidates?.[0]?.finishReason ?? 'UNKNOWN';

        // Extract content — filter out thinking parts (thought: true) which appear in
        // the parts array when thinking is enabled; join remaining text parts.
        const parts: Array<{ text?: string; thought?: boolean }> =
          data.candidates?.[0]?.content?.parts ?? [];
        const content = parts
          .filter((p) => !p.thought)
          .map((p) => p.text ?? '')
          .join('') || null;

        // Extract token usage — Gemini 2.5 adds thoughtsTokenCount when thinking is used
        const usage = data.usageMetadata;
        const tokens = usage
          ? {
              input: usage.promptTokenCount || 0,
              output: usage.candidatesTokenCount || 0,
              ...(usage.cachedContentTokenCount ? { cached: usage.cachedContentTokenCount } : {}),
              ...(usage.thoughtsTokenCount ? { thinking: usage.thoughtsTokenCount } : {}),
            }
          : undefined;

        console.log(
          `[GeminiService] ${modelName} | finishReason=${finishReason} | ` +
            `input=${tokens?.input ?? '?'} output=${tokens?.output ?? '?'}` +
            (tokens?.cached ? ` cached=${tokens.cached}` : '') +
            (tokens?.thinking ? ` thinking=${tokens.thinking}` : ''),
        );

        if (finishReason !== 'STOP') {
          console.warn(`[GeminiService] Non-STOP finishReason: ${finishReason}`);
        }

        if (!content) {
          throw new Error('Empty response from Gemini API');
        }

        return { content, model, finishReason, tokens };
      } catch (error) {
        // Log the full error server-side for debugging
        console.error('GeminiService error:', error);

        if (error instanceof Error) throw error;

        throw new Error('An unexpected error occurred while communicating with Gemini API');
      }
    });
  }
}

/**
 * Returns the module-level singleton GeminiService instance.
 * Always prefer this over `new GeminiService()` so that the concurrency limiter
 * and quota state are shared across all requests within the same server process.
 */
export function getGeminiService(): GeminiService {
  if (!_instance) {
    _instance = new GeminiService();
  }
  return _instance;
}

/**
 * Default export
 */
export default GeminiService;
