import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/eliab23"),
  title: {
    default: "Gezehagn Lema | Software Engineering Student & Developer",
    template: "%s | Gezehagn Lema",
  },
  description:
    "Portfolio of Gezehagn Lema, a Software Engineering student building practical web applications and exploring intelligent technologies.",
  authors: [{ name: "Gezehagn Lema", url: "https://github.com/eliab23" }],
  creator: "Gezehagn Lema",
  keywords: [
    "Gezehagn Lema",
    "Software Engineering",
    "Web Development",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "Ethiopia",
  ],
  openGraph: {
    type: "website",
    title: "Gezehagn Lema | Software Engineering Student & Developer",
    description:
      "A collection of projects, skills, and learning experiences in software engineering and web development.",
    siteName: "Gezehagn Lema Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gezehagn Lema | Software Engineering Student & Developer",
    description: "Building practical software and learning through projects.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable + " " + geistMono.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
