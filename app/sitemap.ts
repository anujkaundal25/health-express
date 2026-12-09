import type { MetadataRoute } from "next";
import blog from "@/components/data/blog";
import { servicePages, site } from "@/components/data/site";

export const dynamic = "force-static";

// Every URL ends in "/" so it matches the page canonical exactly (trailingSlash: true).
// The driver application page is left out on purpose: it is a recruitment page, not a patient landing page.
const STATIC_PAGES = [
  "",
  "about",
  "services",
  "ambulette-service-brooklyn",
  "south-brooklyn-ambulette",
  "faq",
  "contact",
  "schedule",
  "blog",
];

const url = (path: string) => (path ? `${site.url}/${path}/` : `${site.url}/`);

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified on static pages: a build timestamp on every URL tells Google the dates are unreliable.
  return [
    ...STATIC_PAGES.map((p) => ({
      url: url(p),
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...servicePages.map((s) => ({
      url: url(`services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...blog.map((post) => ({
      url: url(`blog/${post.slug}`),
      lastModified: post.updatedAt ?? post.publishedAt,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
