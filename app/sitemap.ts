import type { MetadataRoute } from "next";
import { client } from "../sanity/lib/client";

const SITE = "https://www.brazzprandcomms.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts: { slug: string; updated: string }[] = await client.fetch(
    `*[_type == "post" && defined(slug.current)]{ "slug": slug.current, "updated": _updatedAt }`
  );
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...posts.map((p) => ({
      url: `${SITE}/blog/${p.slug}`,
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
