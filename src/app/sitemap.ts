import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const sections = ["", "sobre", "areas", "diferenciais", "contato"];
  return sections.map((s) => ({
    url: s ? `${SITE_URL}/${s}` : SITE_URL,
    lastModified: now,
    changeFrequency: "monthly",
    priority: s === "" ? 1 : 0.8,
  }));
}
