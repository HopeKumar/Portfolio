import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://businessos.com"),
  title: "BusinessOS — Premium Custom Software & AI Automation Development",
  description: "We engineer premium custom web platforms, self-healing AI agents, and event-driven workflow automations that eliminate manual operational overhead.",
  keywords: ["custom software", "business automation", "AI agents", "Next.js development", "SaaS builders", "workflow automation", "Stripe integration"],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://businessos.com",
    title: "BusinessOS — Premium Custom Software & AI Automation",
    description: "We engineer premium custom web platforms, self-healing AI agents, and event-driven workflow automations that eliminate manual operational overhead.",
    siteName: "BusinessOS",
  },
  twitter: {
    card: "summary_large_image",
    title: "BusinessOS — Premium Custom Software & AI Automation",
    description: "We engineer premium custom web platforms, self-healing AI agents, and event-driven workflow automations that eliminate manual operational overhead.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
