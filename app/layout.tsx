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
  title: "Gezehagn Lema | Software Engineering Student & Full-Stack Developer",
  description:
    "Portfolio of Gezehagn Lema (eliab23) — 4th-Year Software Engineering student at Wolkite University specializing in Next.js, React, TypeScript, and Python.",
  authors: [{ name: "Gezehagn Lema", url: "https://github.com/eliab23" }],
  keywords: [
    "Gezehagn Lema",
    "eliab23",
    "Software Engineering",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Python",
    "Ethiopia Developer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
