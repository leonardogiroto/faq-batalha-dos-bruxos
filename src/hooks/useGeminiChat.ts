'use client';

import { useState, useCallback } from 'react';
import type { Message } from '@/services/gemini-service';

export interface UseGeminiChatReturn {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
  clearError: () => void;
}

/**
 * Number of past exchanges (user + assistant pairs) to include in each API request.
 * Full history is kept in state for display; only the last window is sent to the model.
 * Keeps follow-up questions working while bounding input token costs.
 */
const HISTORY_WINDOW = 2;

/**
 * Hook for managing chat with Gemini API
 * Handles message state, loading states, and error handling
 * Displays complete messages once the API response arrives
 */
export function useGeminiChat(): UseGeminiChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      // Validate input
      if (!content.trim()) {
        setError('Message cannot be empty');
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        // Add user message to chat
        const userMessage: Message = { role: 'user', content };
        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);

        // Send only the last HISTORY_WINDOW exchanges to the API to limit input tokens.
        // updatedMessages is still stored in full for UI display.
        const apiMessages = updatedMessages.slice(-(HISTORY_WINDOW * 2 + 1));

        // Send to API and wait for complete response
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: apiMessages,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        // Parse the complete response
        const data = await response.json();

        // Add assistant message to chat
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.content },
        ]);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An error occurred';
        setError(errorMessage);
        // Remove the user message if request failed
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setIsLoading(false);
      }
    },
    [messages]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
    clearError,
  };
}