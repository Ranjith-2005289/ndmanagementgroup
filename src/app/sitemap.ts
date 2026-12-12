import type { MetadataRoute } from "next";
import { companyNav, mainNav, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = Array.from(new Set([...mainNav, ...companyNav].map((item) => item.href)));
  return paths.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/services" || path === "/contact" ? 0.9 : 0.7,
  }));
}
