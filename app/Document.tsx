import type { ReactNode } from "react";
import type { Language } from "./languages";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import ChatButton from "@/components/ChatButton";
import SiteFooter from "@/components/SiteFooter";
import { SiteSchema } from "@/components/Schema";
import "./globals.css";

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const body = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export default function Document({ children, language }: { children: ReactNode; language: Language }) {
  return (
    <html lang={language} className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <SiteSchema language={language} />
        <SmoothScroll>
          <Nav language={language} />
          {children}
          <SiteFooter language={language} />
          <ChatButton language={language} />
        </SmoothScroll>
      </body>
    </html>
  );
}
