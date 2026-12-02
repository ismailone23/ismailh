import type { MetadataRoute } from "next";
import { projects } from "@/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.ismailh.dev/",
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `https://www.ismailh.dev/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
