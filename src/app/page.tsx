import { FAQ } from "@/components/FAQ/FAQ";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FolderOpen } from "lucide-react";
import Link from "next/link";
// import { ChatDialog } from "@/components/chat/ChatDialog";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center">
        <h1 className="w-full p-6 text-center text-4xl tracking-wide">
          FAQ: Batalha dos Bruxos
        </h1>

        <Image
          className="w-full"
          src="/caixa-batalha-dos-bruxos.png"
          alt=""
          width={1024}
          height={900}
          preload
        />

        <Button asChild className="mt-6 mb-2" variant="secondary" size="sm">
          <Link
            target="_blank"
            href="https://drive.google.com/drive/folders/1fXV7B5YjDuMnuRJf2VvI6TYdMa_ICwzK?usp=drive_link"
          >
            <FolderOpen /> Acesse aqui os manuais
          </Link>
        </Button>

        <FAQ />
        {/* <ChatDialog /> */}
      </main>
    </div>
  );
}
