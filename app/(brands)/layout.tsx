import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import "../globals.css";
import "./brands.css";

const poppins = Poppins({ weight: ["400", "600", "700"], subsets: ["latin"], variable: "--brand-font", display: "swap" });

export default function BrandLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
