import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "КидЗона — Мир детских радостей",
  description: "Игрушки, парки, аттракционы и интересные места для детей",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
