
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
  title: {
    default: "TokenWise — Smarter AI Spending",
    template: "%s | TokenWise",
  },
  description:
    "Analyze your LLM workloads, compare AI models, and discover intelligent strategies to reduce your AI infrastructure costs.",
  applicationName: "TokenWise",
  keywords: [
    "LLM cost optimizer",
    "AI cost calculator",
    "TokenWise",
    "LLM pricing",
    "AI cost optimization",
  ],
  openGraph: {
    title: "TokenWise — Smarter AI Spending",
    description:
      "Discover how much you could save on your LLM workloads.",
    type: "website",
    siteName: "TokenWise",
  },
  twitter: {
    card: "summary_large_image",
    title: "TokenWise — Smarter AI Spending",
    description:
      "Optimize your LLM costs with intelligent recommendations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
