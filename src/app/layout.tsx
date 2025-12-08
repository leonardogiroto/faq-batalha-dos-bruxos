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
  metadataBase: new URL("https://faq.batalhadosbruxos.com.br"),
  title: {
    default: "FAQ | Batalha dos Bruxos",
    template: "%s | FAQ – Batalha dos Bruxos",
  },
  description:
    "FAQ oficial com informações atualizadas do jogo Batalha dos Bruxos.",
  openGraph: {
    type: "website",
    url: "/",
    title: "FAQ | Batalha dos Bruxos",
    description:
      "Encontre respostas rápidas sobre dúvidas comuns sobre o jogo e suas regras.",
    siteName: "FAQ | Batalha dos Bruxos",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 320,
        height: 320,
        alt: "Chapéu de bruxo, logo oficial do jogo Batalha dos Bruxos.",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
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
