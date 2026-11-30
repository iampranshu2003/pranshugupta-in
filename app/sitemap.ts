import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { getPublishedArticles } from "@/lib/articles";

const BASE_URL = "https://www.pranshugupta.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([
    getProjects(),
    getPublishedArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/now`, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE_URL}/lab`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/writing`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${BASE_URL}/projects/${p.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${BASE_URL}/writing/${a.slug}`,
    lastModified: new Date(a.published_at ?? a.created_at),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
