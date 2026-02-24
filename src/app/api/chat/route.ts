import { createHash } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getGeminiService } from '@/services/gemini-service';
import type { ChatRequest, Message } from '@/services/gemini-service';

/**
 * POST /api/chat
 *
 * Handles chat requests and communicates with Gemini API securely.
 *
 * Request body:
 * {
 *   "messages": [
 *     { "role": "user", "content": "Your message here" },
 *     { "role": "assistant", "content": "Assistant response" }
 *   ]
 * }
 *
 * Response:
 * {
 *   "content": "Assistant's complete response",
 *   "tokens": { "input": 10, "output": 50 }
 * }
 */

// ---------------------------------------------------------------------------
// Per-IP rate limiter (in-memory, per serverless instance)
//
// Caveat: Vercel may run multiple instances concurrently so counters are not
// shared across them. For low-traffic apps this is fine — each instance still
// independently enforces the limit, and the same IP is usually routed to the
// same warm instance by the CDN.
// ---------------------------------------------------------------------------

interface RateLimitEntry {
  count: number;
  windowStart: number;
}

const ipRequests = new Map<string, RateLimitEntry>();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 10; // requests per minute per IP

const ipDailyRequests = new Map<string, RateLimitEntry>();
const DAILY_WINDOW_MS = 24 * 60 * 60_000; // 24 hours
const DAILY_LIMIT_MAX = 50; // requests per day per IP

/**
 * Returns null if the request is allowed, or which limit was hit ('minute' | 'day').
 * Checks both limits before updating either counter — a daily rejection does not
 * consume a per-minute slot.
 */
function checkRateLimit(ip: string): 'minute' | 'day' | null {
  const now = Date.now();

  const entry = ipRequests.get(ip);
  const newMinuteWindow = !entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS;
  if (!newMinuteWindow && entry!.count >= RATE_LIMIT_MAX) return 'minute';

  const daily = ipDailyRequests.get(ip);
  const newDayWindow = !daily || now - daily.windowStart > DAILY_WINDOW_MS;
  if (!newDayWindow && daily!.count >= DAILY_LIMIT_MAX) return 'day';

  // Both limits passed — update counters
  if (newMinuteWindow) ipRequests.set(ip, { count: 1, windowStart: now });
  else entry!.count++;

  if (newDayWindow) ipDailyRequests.set(ip, { count: 1, windowStart: now });
  else daily!.count++;

  return null;
}

// ---------------------------------------------------------------------------
// Allowed origins
// ---------------------------------------------------------------------------

/**
 * Returns true if the Origin header is acceptable.
 *
 * In the browser, same-origin fetch() always sends an Origin header matching
 * the page domain. This blocks casual cross-origin abuse (other sites, naive
 * bots). Note: Origin headers can be forged by non-browser clients, so this
 * is not a security guarantee — it's a practical deterrent combined with
 * rate limiting.
 */
function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');

  // No Origin header: direct server-to-server call or same-site navigation.
  // Allow in development; block in production to prevent headerless bots.
  if (!origin) {
    return process.env.NODE_ENV !== 'production';
  }

  // Origin host must exactly match the host serving the app (same-origin or Vercel preview URL)
  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) return true;
  } catch {
    return false; // malformed Origin header
  }

  // Also allow localhost during development
  if (process.env.NODE_ENV !== 'production' && origin.startsWith('http://localhost')) {
    return true;
  }

  return false;
}

// ---------------------------------------------------------------------------
// Google Sheets logging (fire-and-forget)
// ---------------------------------------------------------------------------

async function logToSheets(data: {
  question: string;
  response: string;
  model: string | undefined;
  tokens_input: number | undefined;
  tokens_output: number | undefined;
  ip: string;
}): Promise<void> {
  const webhookUrl = process.env.LOGGING_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('[logToSheets] LOGGING_WEBHOOK_URL não configurada, pulando logging.');
    return;
  }

  console.log('[logToSheets] Enviando log para Google Sheets...');

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        question: data.question,
        response: data.response,
        model: data.model ?? 'unknown',
        tokens_input: data.tokens_input ?? 0,
        tokens_output: data.tokens_output ?? 0,
      }),
    });
    const body = await res.text();
    console.log(`[logToSheets] Resposta do webhook: ${res.status} ${res.statusText} | redirected: ${res.redirected} | url: ${res.url} | body: ${body.slice(0, 500)}`);
  } catch (err) {
    console.error('[logToSheets] Falha ao enviar log:', err);
  }
}

/** Server-side history cap: mirrors HISTORY_WINDOW=2 in the frontend hook. */
const MAX_MESSAGES = 5;

export async function POST(request: NextRequest) {
  try {
    // Validate request method
    if (request.method !== 'POST') {
      return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
    }

    // Origin check — block requests from unexpected origins
    if (!isAllowedOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Rate limiting — applied before any expensive work
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '127.0.0.1';

    const limited = checkRateLimit(ip);
    if (limited) {
      const retryAfter = limited === 'minute' ? '60' : '86400';
      const error =
        limited === 'minute'
          ? 'Muitas requisições. Aguarde um momento antes de tentar novamente.'
          : 'Limite diário atingido. Tente novamente amanhã.';
      return NextResponse.json({ error }, { status: 429, headers: { 'Retry-After': retryAfter } });
    }

    // Parse request body
    let body: ChatRequest;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON in request body' }, { status: 400 });
    }

    // Validate request structure
    if (!body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: 'Request must include a non-empty messages array' },
        { status: 400 },
      );
    }

    // Server-side history cap: never forward more than 5 messages (2 exchanges + new question),
    // regardless of what the client sends. Mirrors the HISTORY_WINDOW=2 in the frontend hook.
    if (body.messages.length > MAX_MESSAGES) {
      body = { messages: body.messages.slice(-MAX_MESSAGES) };
    }

    // Get the shared Gemini service instance
    const geminiService = getGeminiService();

    // Get response from Gemini
    const response = await geminiService.chat(body);

    // Log question + response to Google Sheets (fire-and-forget)
    const lastUserMessage = (body.messages as Message[]).findLast((m) => m.role === 'user');
    void logToSheets({
      question: lastUserMessage?.content ?? '',
      response: response.content,
      model: response.model,
      tokens_input: response.tokens?.input,
      tokens_output: response.tokens?.output,
      ip,
    });

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('Chat API error:', error);

    const errorMessage = error instanceof Error ? error.message : 'Internal server error';

    // Don't expose sensitive error details to client
    if (errorMessage.includes('API key') || errorMessage.includes('authentication')) {
      return NextResponse.json({ error: 'Service authentication failed' }, { status: 500 });
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
