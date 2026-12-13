import Home from "../Home";
import { siteMetadata } from "../metadata";

export const metadata = siteMetadata("mg");

export default function Page() {
  return <Home language="mg" />;
}
