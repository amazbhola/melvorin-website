import { unstable_cache } from "next/cache";
import { company, divisions as baseDivisions, products as baseProducts, resources as baseResources, categories as baseCategories, defaultNews, Product, Division, Category, NewsItem, Company } from "@/data/site";
import { dbReady, getJSON, setJSON } from "./db";

export type DocItem = { id: string; title: string; type: string; desc: string; url: string; version: string; revised: string; access: "public" | "request" };
export type Job = { id: string; title: string; department: string; location: string; type: string; summary: string; requirements: string; open: boolean };
export type Settings = {
  heroTitle?: string; heroText?: string; heroImage?: string; announcement?: string; announcementLink?: string;
  phone?: string; email?: string; address?: string; hours?: string; facebook?: string; linkedin?: string;
};
export type DivisionOverride = Partial<Pick<Division, "active" | "status" | "summary" | "detail" | "name" | "image" | "visible">>;
export type Content = {
  productOverrides: Record<string, Partial<Product>>;
  customProducts: Product[];
  divisionOverrides: Record<string, DivisionOverride>;
  customDivisions: Division[];
  customCategories: Category[];
  documents: DocItem[] | null; // null → use defaults
  news: NewsItem[] | null;
  jobs: Job[];
  settings: Settings;
};
const empty: Content = { productOverrides: {}, customProducts: [], divisionOverrides: {}, customDivisions: [], customCategories: [], documents: null, news: null, jobs: [], settings: {} };

export const CONTENT_TAG = "content";
const load = unstable_cache(async (): Promise<Content> => {
  if (!dbReady) return empty;
  try { return { ...empty, ...((await getJSON<Content>("mlv:content")) ?? {}) }; } catch { return empty; }
}, ["mlv-content-v2"], { tags: [CONTENT_TAG], revalidate: 300 });

export const getContent = () => load();
export async function saveContent(c: Content) { await setJSON("mlv:content", c); }
export async function loadFresh(): Promise<Content> {
  if (!dbReady) return empty;
  return { ...empty, ...((await getJSON<Content>("mlv:content")) ?? {}) };
}

export function mergeCategories(c: Content): Category[] {
  const all = [...baseCategories, ...c.customCategories];
  all.forEach((k) => { if (k.count === undefined) k.count = 0; });
  return all;
}
export function mergeProducts(c: Content, includeHidden = false): Product[] {
  const all = [...baseProducts.map((p) => ({ ...p, ...(c.productOverrides[p.slug] ?? {}) })), ...c.customProducts.map((p) => ({ ...p, custom: true, ...(c.productOverrides[p.slug] ?? {}) }))];
  return includeHidden ? all : all.filter((p) => !p.hidden);
}
export async function getProducts() { return mergeProducts(await getContent()); }
export async function getProductBySlug(slug: string) { return (await getProducts()).find((p) => p.slug === slug); }
export async function getCategories(): Promise<Category[]> {
  const c = await getContent(); const prods = mergeProducts(c);
  return mergeCategories(c).map((k) => ({ ...k, count: prods.filter((p) => p.category === k.slug).length }));
}

export function mergeDivisions(c: Content, includeHidden = false): Division[] {
  const all = [...baseDivisions, ...c.customDivisions.map((d) => ({ ...d, custom: true }))].map((d) => ({ ...d, visible: true, ...(c.divisionOverrides[d.slug] ?? {}) }));
  return includeHidden ? all : all.filter((d) => d.visible !== false);
}
export async function getDivisions(): Promise<Division[]> { return mergeDivisions(await getContent()); }

export async function getDocuments(): Promise<DocItem[]> {
  const c = await getContent();
  if (c.documents) return c.documents;
  return baseResources.map((r, i) => ({ id: `d${i}`, title: r.title, type: r.type, desc: r.desc, url: "", version: "", revised: "", access: "request" as const }));
}
export async function getNews(): Promise<NewsItem[]> {
  const c = await getContent();
  return [...(c.news ?? defaultNews)].sort((a, b) => b.date.localeCompare(a.date));
}
export async function getJobs(): Promise<Job[]> { return (await getContent()).jobs.filter((j) => j.open); }
export async function getSettings(): Promise<Settings> { return (await getContent()).settings; }

/** Company details with any admin overrides applied. */
export function applyCompany(s: Settings): Company {
  const phone = s.phone?.trim();
  const raw = phone ? phone.replace(/\D/g, "") : company.phoneRaw;
  return {
    ...company,
    phone: phone || company.phone,
    phoneRaw: raw,
    whatsapp: phone ? `https://wa.me/${raw}` : company.whatsapp,
    email: s.email?.trim() || company.email,
    address: s.address?.trim() || company.address,
    hours: s.hours?.trim() || company.hours,
    social: { facebook: s.facebook?.trim() || company.social.facebook, linkedin: s.linkedin?.trim() || company.social.linkedin },
  };
}
export async function getCompany(): Promise<Company> { return applyCompany(await getSettings()); }
