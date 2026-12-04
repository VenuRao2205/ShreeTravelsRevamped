import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { routes, servicePages } from "@/content/landing";

export default function sitemap(): MetadataRoute.Sitemap {
  const top = ["", "/services", "/pricing", "/outstation", "/about", "/reviews", "/contact", "/payment", "/privacy", "/terms", "/cancellation"];
  const priority = (p: string) => (p === "" ? 1 : ["/services", "/pricing", "/outstation", "/contact"].includes(p) ? 0.8 : 0.6);
  return [
    ...top.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: priority(p) })),
    ...servicePages.map((s) => ({ url: `${site.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...routes.map((r) => ({ url: `${site.url}/outstation/${r.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
