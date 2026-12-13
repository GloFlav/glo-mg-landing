import BrandLanding, { brandMetadata } from "@/components/BrandLanding";

export const metadata = brandMetadata("aia");

export default function Page() {
  return <BrandLanding brand="aia" />;
}
