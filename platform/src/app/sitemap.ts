import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog/posts";

const SITE_URL = "https://www.funkraus.de";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();

  // lastModified only where we know the real date; a date that changes on every build teaches Google to ignore it.
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/kurs`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ki-tower`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/preis`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: posts[0] ? new Date(posts[0].updatedAt) : undefined, changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/partner`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/impressum`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/agb`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/datenschutz`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
