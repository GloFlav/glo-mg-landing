import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import TopBar from "@/components/TopBar";
import Nav from "@/components/Nav";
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

export const metadata: Metadata = {
  title: "Glo — Building the web that moves",
  description:
    "Studio créatif tech — full-stack, 3D web et IA. On conçoit des sites qui marquent et que tes clients n'oublient pas.",
  metadataBase: new URL("https://glo.mg"),
  openGraph: {
    title: "Glo — Building the web that moves",
    description:
      "Studio créatif tech — full-stack, 3D web et IA.",
    url: "https://glo.mg",
    siteName: "Glo",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll>
          <TopBar />
          <Nav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
