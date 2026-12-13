import BrandLanding, { brandMetadata } from "@/components/BrandLanding";

export const metadata = brandMetadata("gasymind");

export default function Page() {
  return <BrandLanding brand="gasymind" />;
}
