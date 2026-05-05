import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OnCoin - 加密货币直播平台",
  description: "AI 驱动的加密货币直播学习平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" className="dark">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
