import Interior, { pageTitle, slugs } from "../../Interior";
import { siteMetadata } from "../../metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return siteMetadata("fr", `/${slug}/`, pageTitle(slug, "fr"), slug === "cgv" || slug === "cgu");
}

export default async function Page({ params }: Props) {
  return <Interior slug={(await params).slug} language="fr" />;
}
