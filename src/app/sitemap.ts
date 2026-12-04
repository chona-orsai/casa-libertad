import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/campaign";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/100amigos`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
