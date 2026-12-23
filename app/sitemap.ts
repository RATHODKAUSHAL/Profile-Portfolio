import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

// Update a route's date whenever that page's content changes.
const routes = [
  { path: "", updated: "2026-12-23", priority: 1, changeFrequency: "weekly" },
  { path: "/about", updated: "2026-12-23", priority: 0.9, changeFrequency: "monthly" },
  { path: "/projects", updated: "2026-12-23", priority: 0.9, changeFrequency: "monthly" },
  { path: "/projects/fleetconnekt", updated: "2026-11-05", priority: 0.8, changeFrequency: "monthly" },
  { path: "/projects/trukky-enterprise", updated: "2026-12-23", priority: 0.8, changeFrequency: "monthly" },
  { path: "/projects/parcel-measurement", updated: "2026-12-23", priority: 0.8, changeFrequency: "monthly" },
  { path: "/projects/oryen-solutions", updated: "2026-12-23", priority: 0.8, changeFrequency: "monthly" },
  { path: "/experience", updated: "2026-11-05", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services", updated: "2026-12-23", priority: 0.9, changeFrequency: "monthly" },
  { path: "/resume", updated: "2026-12-23", priority: 0.7, changeFrequency: "monthly" },
  { path: "/skills", updated: "2026-11-05", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", updated: "2026-11-05", priority: 0.8, changeFrequency: "weekly" },
  { path: "/contact", updated: "2026-12-23", priority: 0.6, changeFrequency: "yearly" },
] as const;

// Portraits listed in the sitemap help image search match the name to a face.
const pageImages: Record<string, string[]> = {
  "": ["/Images/kaushal-rathod-software-developer.webp"],
  "/about": ["/Images/kaushal-rathod-outdoor-portrait.webp", "/Images/kaushal-rathod-software-developer.webp"],
  "/projects/trukky-enterprise": ["/Images/trukky-enterprise-login.webp"],
  "/projects/oryen-solutions": ["/Images/oryen-solutions-website.webp"],
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route.path}`,
    lastModified: new Date(route.updated),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(pageImages[route.path]
      ? { images: pageImages[route.path].map((image) => `${siteConfig.siteUrl}${image}`) }
      : {}),
  }));

  const blogPages: MetadataRoute.Sitemap = getBlogPosts().map((post) => ({
    url: `${siteConfig.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${siteConfig.siteUrl}/blog/${post.slug}/opengraph-image`],
  }));

  return [...staticPages, ...blogPages];
}
