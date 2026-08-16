import type { MetadataRoute } from "next";
import { getRequestBaseUrl } from "@/lib/urls";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await getRequestBaseUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", base).toString(),
  };
}
