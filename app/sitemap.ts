import type { MetadataRoute } from "next";
import { posts } from "@/lib/content";

const siteUrl = "https://aiflownote.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const noteEntries = posts.map((post) => ({
    url: `${siteUrl}/notes/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    },
    ...noteEntries
  ];
}
