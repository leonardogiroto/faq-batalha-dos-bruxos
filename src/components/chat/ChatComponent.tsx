'use client';

import { useState } from 'react';
import type { UseGeminiChatReturn } from '@/hooks/useGeminiChat';
import { Textarea } from '@/components/ui/textarea';

function formatBold(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export function ChatComponent({
  messages,
  isLoading,
  error,
  sendMessage,
  clearMessages,
  clearError,
}: UseGeminiChatReturn) {
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    await sendMessage(input);
    setInput('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await handleSend();
  };

  return (
    <div className="flex flex-col h-full overflow-hidden max-w-2xl mx-auto w-full">
      {/* Messages Container */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-3 px-6 text-gray-500 text-center">
            <p className="font-medium text-gray-700">Tire suas dúvidas!</p>
            <ul className="text-sm space-y-1">
              <li>- Mencione o nome da(s) carta(s) envolvida(s) na sua dúvida</li>
              <li>- Tente dar o máximo de contexto possível</li>
            </ul>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none'
                  : 'bg-gray-200 text-gray-900 rounded-bl-none'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{formatBold(msg.content)}</p>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg rounded-bl-none">
              <p className="text-sm">Pensando...</p>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="flex justify-start">
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg rounded-bl-none max-w-xs lg:max-w-md">
              <p className="text-sm font-semibold">Erro ao elaborar resposta. Por favor, tente novamente mais tarde.</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="border-t p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Minha dúvida é..."
            disabled={isLoading}
            className="flex-1 min-h-0 max-h-32 resize-none overflow-y-auto"
            rows={1}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
          >
            {isLoading ? 'Enviando...' : 'Enviar'}
          </button>
        </form>
      </div>
    </div>
  );
}
