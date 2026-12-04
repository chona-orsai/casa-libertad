import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/campaign";

const PRIVATE_PATHS = ["/admin", "/api/"];

// Crawlers de IA: se permiten de forma explícita para que el sitio
// pueda aparecer citado en ChatGPT, Perplexity, Claude y Gemini.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
