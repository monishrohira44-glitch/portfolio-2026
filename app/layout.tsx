import type { Metadata } from "next";
import { Anton, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Monish Rohira — AI Product Manager",
  description:
    "AI Product Manager and 0-to-1 builder. A full-screen interactive portfolio of shipped AI products and ventures.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body
        className={`${anton.variable} ${archivo.variable} ${plexMono.variable}`}
        style={{ fontFamily: "var(--font-archivo), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
