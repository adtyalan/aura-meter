import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura Meter | Decode Your Vibe",
  description: "The AI-powered, Gen Z aura scanner. Roast your reality, reveal your vibe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} min-h-[100dvh] antialiased bg-black text-white selection:bg-fuchsia-500/30`}>
      <body className="min-h-[100dvh] flex flex-col font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
