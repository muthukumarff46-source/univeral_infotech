import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

const BASE_URL = "https://universalinfotech.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = siteConfig.services.map(
    (service) => ({
      url: `${BASE_URL}${service.href}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  return [...staticRoutes, ...serviceRoutes];
}
