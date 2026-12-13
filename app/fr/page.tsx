import Home from "../Home";
import { siteMetadata } from "../metadata";

export const metadata = siteMetadata("fr");

export default function Page() {
  return <Home language="fr" />;
}
