import type { ReactNode } from "react";
import Document from "../Document";
import { siteMetadata } from "../metadata";

export const metadata = siteMetadata("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document language="en">{children}</Document>;
}
