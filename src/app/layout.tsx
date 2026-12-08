import type { Metadata } from "next";
import Image from "next/image";
import pageBackground from "../../images/background.png";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ideias que vestem | Redzone",
  description:
    "Envie frases para novas estampas, vote nas suas favoritas e ajude a criar a próxima camiseta Redzone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <div aria-hidden="true" className="page-background">
          <Image
            alt=""
            className="page-background-image"
            fetchPriority="high"
            fill
            placeholder="blur"
            preload
            sizes="100vw"
            src={pageBackground}
          />
        </div>
        <div className="page-content">{children}</div>
      </body>
    </html>
  );
}
