import type { MetadataRoute } from "next";
import { HREFLANGS, MARKETS, SITE_URL } from "@/lib/markets";

export default function sitemap(): MetadataRoute.Sitemap {
  // Bump this when page content really changes.
  const lastModified = new Date("2026-11-30");
  const pages: [path: string, priority: number][] = [
    ["", 1.0],
    ["/services", 0.9],
    ["/about", 0.8],
    ["/our-work", 0.8],
    ["/products", 0.8],
    ["/careers", 0.7],
    ["/contact", 0.6],
  ];

  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, lastModified, priority })),
    ...MARKETS.map((m) => ({
      url: `${SITE_URL}/${m.slug}`,
      lastModified,
      priority: 0.9,
      alternates: { languages: HREFLANGS },
    })),
  ];
}
