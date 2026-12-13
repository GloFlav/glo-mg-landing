import type { ReactNode } from "react";
import Document from "../Document";
import { siteMetadata } from "../metadata";

export const metadata = siteMetadata("fr");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document language="fr">{children}</Document>;
}
