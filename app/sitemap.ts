import type { MetadataRoute } from "next";
import { divisions, industries, company } from "@/data/site";
import { getProducts } from "@/lib/content";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? company.url;
  const products = await getProducts();
  const fixed = ["", "/about", "/divisions", "/products", "/industries", "/research-development", "/manufacturing-quality", "/sustainability", "/career", "/news", "/resources", "/contact", "/privacy", "/terms"];
  return [...fixed, ...divisions.map((d) => `/divisions/${d.slug}`), ...industries.map((i) => `/industries/${i.slug}`), ...products.map((p) => `/products/${p.slug}`)]
    .map((u) => ({ url: base + u, lastModified: new Date(), priority: u === "" ? 1 : u.split("/").length > 2 ? 0.6 : 0.8 }));
}
