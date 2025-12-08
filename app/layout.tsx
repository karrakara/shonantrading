import "../lib/fonts/_active.css";
import "../lib/fonts/_vars.css";
import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/shared/Header";
import { Footer } from "./components/shared/Footer";

export const metadata: Metadata = {
  title: "Shonan Trading - 千葉県柏市の中古車輸出・買取",
  description: "欧州車・旧車専門の高価買取と輸出代行サービス。アイルランド・英国への直結ルートで、他社より高く買い取ります。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased font-body">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
