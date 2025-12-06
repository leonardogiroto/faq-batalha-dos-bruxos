import { FAQ } from "@/components/FAQ/FAQ";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center">
        <h1 className="w-full p-6 text-center text-4xl tracking-wide">
          FAQ: Batalha dos Bruxos
        </h1>

        <Image
          className="w-full"
          src="/caixa-batalha-dos-bruxos.jpeg"
          alt=""
          width={1024}
          height={900}
          preload
        />

        <FAQ />
      </main>
    </div>
  );
}
