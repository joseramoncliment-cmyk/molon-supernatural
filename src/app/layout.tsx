import type { Metadata } from "next";
import { Cinzel, Inter, Special_Elite } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const specialElite = Special_Elite({
  variable: "--font-special-elite",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Molón Supernatural — Juegos Reunidos Winchester",
  description:
    "Hub de minijuegos del universo Supernatural: El Maletero Winchester, Trivial del Cazador y Pacto en la Encrucijada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cinzel.variable} ${specialElite.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-amber-600/40 selection:text-[#F3ECE1]">
        <Navbar />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {children}
        </main>
        <footer className="border-t border-[#A88952]/20 bg-[#171412]/80 mt-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#E8DCC4]/60">
            <p className="font-typewriter tracking-wide">
              &ldquo;Saving people, hunting things, the family business.&rdquo;
            </p>
            <p>
              Molón Supernatural · PoC 1 · Proyecto fan sin fines comerciales
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
