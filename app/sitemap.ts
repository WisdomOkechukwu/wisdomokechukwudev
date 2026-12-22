import type { MetadataRoute } from "next";
import { roles, site } from "./portfolio";

export const dynamic = "force-static";

// /projects/* are aliases of /project/* and canonicalise there, so only the canonical URLs are listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" as const, priority });
  return [
    { ...page("/", 1), images: [`${site.url}/og-image.jpg`, `${site.url}/wisdom-sweatshirt.webp`] },
    page("/about", 0.8), page("/project", 0.8), page("/skills", 0.6), page("/contact", 0.6),
    ...roles.map(role => page(`/project/${role.id}`, 0.5)),
  ];
}
