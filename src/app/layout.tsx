import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Poornachandra Kashi | Software Development Engineer 2",
  description:
    "Software Development Engineer 2 specializing in distributed systems, data infrastructure, and high-scale analytics. Python, ClickHouse, FastAPI, observability.",
  keywords: [
    "Software Development Engineer 2",
    "Distributed Systems",
    "ClickHouse",
    "Python",
    "Data Infrastructure",
    "FastAPI",
  ],
  authors: [{ name: "Poornachandra Kashi" }],
  openGraph: {
    title: "Poornachandra Kashi | Software Development Engineer 2",
    description:
      "Software Development Engineer 2 specializing in distributed systems, data infrastructure, and high-scale analytics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
