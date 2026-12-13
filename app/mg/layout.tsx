import type { ReactNode } from "react";
import Document from "../Document";
import { siteMetadata } from "../metadata";

export const metadata = siteMetadata("mg");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document language="mg">{children}</Document>;
}
