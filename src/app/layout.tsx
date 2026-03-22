import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "@/styles/globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Spark Learning & Performance Solutions",
    template: "%s | Spark Learning & Performance Solutions",
  },
  description:
    "Premium corporate training, employability skilling, vocational coaching, and neuroscience-backed Brain Gym programs built for measurable impact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] antialiased"
      >
        <a
          href="#main-content"
          className="sr-only rounded-[var(--radius-md)] bg-[var(--color-neutral-0)] px-4 py-3 text-[var(--color-text-primary)] shadow-[var(--shadow-md)] focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[var(--z-toast)]"
        >
          Skip to content
        </a>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
