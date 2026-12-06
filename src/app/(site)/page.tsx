import type { Metadata } from "next";
import { HomeSections } from "@/components/home/home-sections";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const fallbackTitle =
    "Plickify Academy | AI Skills, Freelancing & Digital Career";
  const fallbackDescription =
    "Practical Bangla courses on AI skills, freelancing, digital marketing, graphic design and passive income — with live classes, recorded lessons and certificates.";
  const meta = await pageMetadata("/", {
    title: { absolute: fallbackTitle },
    description: fallbackDescription,
  });

  // pageMetadata merges admin SEO overrides for title/description; the
  // Open Graph and Twitter cards follow the merged values.
  const ogTitle =
    typeof meta.title === "string" ? meta.title : fallbackTitle;
  const ogDescription =
    typeof meta.description === "string"
      ? meta.description
      : fallbackDescription;

  return {
    ...meta,
    alternates: { canonical: "/" },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: "/",
      siteName: "Plickify Academy",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
    },
  };
}

export default function HomePage() {
  return <HomeSections />;
}
