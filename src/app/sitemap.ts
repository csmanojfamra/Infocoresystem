import type { MetadataRoute } from "next";
import { modules, solutions } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    { path: "/", priority: 1 },
    { path: "/features", priority: 0.9 },
    { path: "/modules", priority: 0.9 },
    { path: "/solutions", priority: 0.8 },
    { path: "/pricing", priority: 0.9 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.2 },
  ];
  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p.path), lastModified: now, changeFrequency: "monthly" as const, priority: p.priority })),
    ...modules.map((m) => ({ url: absoluteUrl(`/modules/${m.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...solutions.map((s) => ({ url: absoluteUrl(`/solutions/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
