import type { MetadataRoute } from "next";
import { site } from "./portfolio";

export const dynamic = "force-static";

// Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini…) are all welcome: the goal is to be found and recommended.
const aiAgents = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: aiAgents, allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
