import BrandLanding, { brandMetadata } from "@/components/BrandLanding";

export const metadata = brandMetadata("guil");

export default function Page() {
  return <BrandLanding brand="guil" />;
}
