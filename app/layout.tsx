// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider"; // <-- 1. Impor di sini

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Portal Artikel Modern",
  description: "Dibangun dengan Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-background text-foreground antialiased`}
      >
        <SessionProvider>{children}</SessionProvider>{" "}
        {/* <-- 2. Bungkus children di sini */}
      </body>
    </html>
  );
}
