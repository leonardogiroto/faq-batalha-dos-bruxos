'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useGeminiChat } from '@/hooks/useGeminiChat';
import { ChatComponent } from './ChatComponent';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function ChatDialog() {
  const [open, setOpen] = useState(false);
  const chatState = useGeminiChat();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir chat"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg hover:bg-blue-600"
      >
        <MessageCircle size={24} />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex h-[80vh] flex-col gap-0 p-0 sm:max-w-lg">
          <DialogHeader className="border-b p-4">
            <DialogTitle>[Beta] Oráculo da Batalha</DialogTitle>
          </DialogHeader>
          <ChatComponent {...chatState} />
        </DialogContent>
      </Dialog>
    </>
  );
}
