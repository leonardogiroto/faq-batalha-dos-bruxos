import type { Metadata } from "next";
import "./globals.css";
import { Pirata_One, IM_Fell_DW_Pica, Lato } from "next/font/google";

const pirataOne = Pirata_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "FAQ: Batalha dos Bruxos",
  description:
    "FAQ oficial e informações atualizadas do jogo Batalha dos Bruxos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${pirataOne.variable} ${lato.variable}`}>
        {children}
      </body>
    </html>
  );
}
