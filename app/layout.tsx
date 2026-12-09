import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // هاد السطر هو يلي بيربط الستايل

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LinkLock - Monetize your links",
  description: "The only Link-in-bio platform that lets you lock premium links behind a monthly subscription.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
