import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KuroKana – Learn Japanese in Cyberpunk Style",
  description:
    "KuroKana is an immersive cyberpunk Japanese learning platform with streaks, XP, kanji tracking, and a sleek anime-inspired dashboard.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased kk-scrollbar`}
      >
        <div className="fixed inset-0 kk-grid-overlay" />
        <div className="fixed inset-0 kk-noise" />
        {children}
      </body>
    </html>
  );
}
