import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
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
  applicationName: "WorkBot",
  title: {
    default: "WorkBot — Trabalho em fluxo",
    template: "%s | WorkBot",
  },
  description:
    "Uma plataforma em construção para conectar processos e automatizar rotinas da sua equipe, um fluxo de cada vez.",
  openGraph: {
    title: "WorkBot — Trabalho em fluxo",
    description:
      "Uma base simples para conectar processos e automatizar rotinas da sua equipe.",
    siteName: "WorkBot",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "WorkBot — Trabalho em fluxo",
    description:
      "Uma base simples para conectar processos e automatizar rotinas da sua equipe.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
