import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Product Radar｜全球 AI 产品动态追踪",
  description: "面向中文用户的高信号 AI 产品动态追踪工具，覆盖 OpenAI、Anthropic、Google、Perplexity、Cursor 等全球 AI 产品动态。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} antialiased text-gray-900`}>
        {children}
      </body>
    </html>
  );
}
