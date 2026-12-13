import Home from "../Home";
import { siteMetadata } from "../metadata";

export const metadata = siteMetadata("en");

export default function Page() {
  return <Home language="en" />;
}
