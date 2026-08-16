import type { MetadataRoute } from "next";
import { newsArticles } from "@/data/news";
import { getRequestBaseUrl } from "@/lib/urls";

const staticRoutes = [
  "",
  "/clube",
  "/historia",
  "/elenco",
  "/noticias",
  "/ingressos",
  "/socio",
  "/patrocinios",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await getRequestBaseUrl();
  const routes = [
    ...staticRoutes,
    ...newsArticles.map((article) => `/noticias/${article.slug}`),
  ];

  return routes.map((route) => ({
    url: new URL(route || "/", base).toString(),
    changeFrequency: route.startsWith("/noticias") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/noticias" ? 0.9 : 0.8,
  }));
}
