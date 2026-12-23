import { unstable_cache } from "next/cache";
import { divisions as baseDivisions, products as baseProducts, resources as baseResources, Product, Division } from "@/data/site";
import { dbReady, getJSON, setJSON } from "./db";

export type DocItem = { id: string; title: string; type: string; desc: string; url: string; version: string; revised: string; access: "public" | "request" };
export type Content = {
  productOverrides: Record<string, Partial<Product>>;
  customProducts: Product[];
  divisionOverrides: Record<string, Partial<Pick<Division, "active" | "status" | "summary">>>;
  documents: DocItem[] | null; // null → use defaults
};
const empty: Content = { productOverrides: {}, customProducts: [], divisionOverrides: {}, documents: null };

export const CONTENT_TAG = "content";
const load = unstable_cache(async (): Promise<Content> => {
  if (!dbReady) return empty;
  try { return { ...empty, ...((await getJSON<Content>("mlv:content")) ?? {}) }; } catch { return empty; }
}, ["mlv-content"], { tags: [CONTENT_TAG], revalidate: 300 });

export const getContent = () => load();
export async function saveContent(c: Content) { await setJSON("mlv:content", c); }
export async function loadFresh(): Promise<Content> {
  if (!dbReady) return empty;
  return { ...empty, ...((await getJSON<Content>("mlv:content")) ?? {}) };
}

export function mergeProducts(c: Content, includeHidden = false): Product[] {
  const all = [...baseProducts.map((p) => ({ ...p, ...(c.productOverrides[p.slug] ?? {}) })), ...c.customProducts.map((p) => ({ ...p, custom: true, ...(c.productOverrides[p.slug] ?? {}) }))];
  return includeHidden ? all : all.filter((p) => !p.hidden);
}
export async function getProducts() { return mergeProducts(await getContent()); }
export async function getProductBySlug(slug: string) { return (await getProducts()).find((p) => p.slug === slug); }

export async function getDivisions(): Promise<Division[]> {
  const c = await getContent();
  return baseDivisions.map((d) => ({ ...d, ...(c.divisionOverrides[d.slug] ?? {}) }));
}
export async function getDocuments(): Promise<DocItem[]> {
  const c = await getContent();
  if (c.documents) return c.documents;
  return baseResources.map((r, i) => ({ id: `d${i}`, title: r.title, type: r.type, desc: r.desc, url: "", version: "", revised: "", access: "request" as const }));
}
