import BrandLanding, { brandMetadata } from "@/components/BrandLanding";

export const metadata = brandMetadata("maoutou");

export default function Page() {
  return <BrandLanding brand="maoutou" />;
}
