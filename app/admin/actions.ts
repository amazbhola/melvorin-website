"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { deleteEnquiry, getEnquiry, updateEnquiry, Enquiry } from "@/lib/db";
import { CONTENT_TAG, DocItem, Job, Settings, loadFresh, mergeCategories, mergeDivisions, saveContent } from "@/lib/content";
import { products as baseProducts, Product, Division, DivisionIcon, DivisionStatus, NewsItem, Category } from "@/data/site";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const refresh = () => { revalidateTag(CONTENT_TAG); revalidatePath("/", "layout"); };

export async function login(_: unknown, fd: FormData) {
  await new Promise((r) => setTimeout(r, 700));
  if (!checkPassword(s(fd, "password"))) return { error: "Incorrect password." };
  await startSession(); redirect("/admin");
}
export async function logout() { await endSession(); redirect("/admin/login"); }

// ── Enquiries ──
export async function updateEnquiryAction(fd: FormData) {
  await requireAdmin();
  const e = await getEnquiry(s(fd, "id")); if (!e) return;
  e.status = s(fd, "status") as Enquiry["status"];
  const note = s(fd, "note"); if (note) e.notes.push({ at: new Date().toISOString(), text: note });
  await updateEnquiry(e); revalidatePath("/admin", "layout");
}
export async function deleteEnquiryAction(fd: FormData) {
  await requireAdmin(); await deleteEnquiry(s(fd, "id")); revalidatePath("/admin", "layout"); redirect("/admin/enquiries");
}

// ── Products ──
export async function saveProduct(fd: FormData) {
  await requireAdmin();
  const c = await loadFresh();
  const slugIn = s(fd, "slug");
  const isNew = !slugIn;
  const code = s(fd, "code").toUpperCase();
  const slug = isNew ? code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : slugIn;
  if (!slug || !s(fd, "name")) return;
  const feats = s(fd, "features").split("\n").map((x) => x.trim()).filter(Boolean);
  const data: Partial<Product> = {
    name: s(fd, "name"), summary: s(fd, "summary"), application: s(fd, "application"), features: feats,
    availability: s(fd, "availability") || undefined, dosage: s(fd, "dosage") || undefined, packaging: s(fd, "packaging") || undefined,
    storage: s(fd, "storage") || undefined, imageUrl: s(fd, "imageUrl") || undefined, shelfLife: s(fd, "shelfLife") || undefined, specs: s(fd, "specs") || undefined,
    tdsUrl: s(fd, "tdsUrl") || undefined, sdsUrl: s(fd, "sdsUrl") || undefined, hidden: fd.get("hidden") === "on",
  };
  if (isNew) {
    const cat = s(fd, "category");
    if (!mergeCategories(c).some((x) => x.slug === cat) || baseProducts.some((p) => p.slug === slug) || c.customProducts.some((p) => p.slug === slug)) return;
    c.customProducts.push({ slug, code, name: data.name!, category: cat, kind: cat === "raw-materials" ? "raw" : "auxiliary", form: (s(fd, "form") as Product["form"]) || "can",
      summary: data.summary ?? "", application: data.application ?? "", industries: ["textile-garments"], features: feats, ...data } as Product);
  } else if (c.customProducts.some((p) => p.slug === slug)) {
    c.customProducts = c.customProducts.map((p) => (p.slug === slug ? { ...p, ...data, category: s(fd, "category") || p.category } as Product : p));
  } else {
    c.productOverrides[slug] = { ...(c.productOverrides[slug] ?? {}), ...data };
  }
  await saveContent(c); refresh(); redirect("/admin/products?saved=1");
}
export async function deleteCustomProduct(fd: FormData) {
  await requireAdmin(); const c = await loadFresh(); const slug = s(fd, "slug");
  c.customProducts = c.customProducts.filter((p) => p.slug !== slug); delete c.productOverrides[slug];
  await saveContent(c); refresh(); redirect("/admin/products");
}
export async function toggleHidden(fd: FormData) {
  await requireAdmin(); const c = await loadFresh(); const slug = s(fd, "slug");
  c.productOverrides[slug] = { ...(c.productOverrides[slug] ?? {}), hidden: s(fd, "hide") === "1" };
  await saveContent(c); refresh(); revalidatePath("/admin/products");
}

// ── Divisions ──
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const lines = (t: string) => t.split("\n").map((x) => x.trim()).filter(Boolean);
const statusList: DivisionStatus[] = ["Initial Operational Business", "Planned Business Expansion", "Long-Term Business Development", "Future Expansion"];
export async function saveDivision(fd: FormData) {
  await requireAdmin(); const c = await loadFresh(); const slug = s(fd, "slug");
  const st = s(fd, "status") as DivisionStatus;
  const o: Record<string, unknown> = {
    active: fd.get("active") === "on", visible: fd.get("visible") === "on", status: statusList.includes(st) ? st : "Planned Business Expansion",
    summary: s(fd, "summary") || undefined, detail: s(fd, "detail") || undefined, name: s(fd, "name") || undefined, image: s(fd, "image") || undefined,
  };
  if (c.customDivisions.some((d) => d.slug === slug)) {
    c.customDivisions = c.customDivisions.map((d) => (d.slug === slug ? { ...d, ...(Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as object), short: s(fd, "name") || d.short } : d));
  } else c.divisionOverrides[slug] = o as never;
  await saveContent(c); refresh(); revalidatePath("/admin/divisions");
}
export async function createDivision(fd: FormData) {
  await requireAdmin(); const c = await loadFresh();
  const name = s(fd, "name"); const slug = slugify(name);
  if (!name || !slug || mergeDivisions(c, true).some((d) => d.slug === slug)) return;
  const cats = lines(s(fd, "categories")).map((l) => { const [t, ...rest] = l.split(":"); return { title: t.trim(), items: rest.join(":").split(",").map((x) => x.trim()).filter(Boolean) }; }).filter((x) => x.title);
  const st = s(fd, "status") as DivisionStatus;
  const no = String(mergeDivisions(c, true).length + 1).padStart(2, "0");
  const d: Division = {
    slug, no, name, short: s(fd, "short") || name, series: `Division ${no}`, status: statusList.includes(st) ? st : "Planned Business Expansion", active: fd.get("active") === "on", visible: true,
    icon: (s(fd, "icon") as DivisionIcon) || "compass", image: s(fd, "image") || undefined, summary: s(fd, "summary"), detail: s(fd, "detail") || s(fd, "summary"),
    applications: s(fd, "applications").split(",").map((x) => x.trim()).filter(Boolean), categories: cats, audience: s(fd, "audience").split(",").map((x) => x.trim()).filter(Boolean), custom: true,
  };
  c.customDivisions.push(d); await saveContent(c); refresh(); revalidatePath("/admin/divisions"); redirect("/admin/divisions?created=1");
}
export async function deleteCustomDivision(fd: FormData) {
  await requireAdmin(); const c = await loadFresh(); const slug = s(fd, "slug");
  c.customDivisions = c.customDivisions.filter((d) => d.slug !== slug); delete c.divisionOverrides[slug];
  await saveContent(c); refresh(); revalidatePath("/admin/divisions");
}

// ── Product categories ──
export async function createCategory(fd: FormData) {
  await requireAdmin(); const c = await loadFresh();
  const name = s(fd, "name"); const slug = slugify(name);
  if (!name || !slug || mergeCategories(c).some((k) => k.slug === slug)) return;
  const tones = ["blue", "cyan", "teal", "green", "indigo", "slate"] as const; const tone = s(fd, "tone") as (typeof tones)[number];
  const k: Category = { slug, name, prefix: slug.slice(0, 3).toUpperCase(), tone: tones.includes(tone) ? tone : "slate", blurb: s(fd, "blurb"), division: s(fd, "division") || "textile-chemicals" };
  c.customCategories.push(k); await saveContent(c); refresh(); revalidatePath("/admin/products");
}
export async function deleteCategory(fd: FormData) {
  await requireAdmin(); const c = await loadFresh(); const slug = s(fd, "slug");
  if (c.customProducts.some((p) => p.category === slug)) return;
  c.customCategories = c.customCategories.filter((k) => k.slug !== slug); await saveContent(c); refresh(); revalidatePath("/admin/products");
}

// ── Site content (homepage banner, announcement, contact details) ──
export async function saveSettings(fd: FormData) {
  await requireAdmin(); const c = await loadFresh();
  const keys: (keyof Settings)[] = ["heroTitle", "heroText", "heroImage", "announcement", "announcementLink", "phone", "email", "address", "hours", "facebook", "linkedin"];
  const st: Settings = {}; keys.forEach((k) => { const v = s(fd, k); if (v) st[k] = v; });
  c.settings = st; await saveContent(c); refresh(); revalidatePath("/admin/site"); redirect("/admin/site?saved=1");
}

// ── News ──
export async function saveNews(fd: FormData) {
  await requireAdmin(); const c = await loadFresh();
  const ids = fd.getAll("id").map(String); const del = fd.getAll("del").map(String); const g = (k: string, i: number) => String(fd.getAll(k)[i] ?? "").trim();
  const items: NewsItem[] = ids.map((id, i) => ({ id, date: g("date", i) || new Date().toISOString().slice(0, 10), title: g("title", i), summary: g("summary", i), category: g("category", i) || "Corporate", link: g("link", i) || undefined })).filter((n) => n.title && !del.includes(n.id));
  const nt = s(fd, "newTitle");
  if (nt) items.push({ id: "n" + Date.now().toString(36), date: s(fd, "newDate") || new Date().toISOString().slice(0, 10), title: nt, summary: s(fd, "newSummary"), category: s(fd, "newCategory") || "Corporate", link: s(fd, "newLink") || undefined });
  c.news = items; await saveContent(c); refresh(); revalidatePath("/admin/news");
}

// ── Careers ──
export async function saveJobs(fd: FormData) {
  await requireAdmin(); const c = await loadFresh();
  const ids = fd.getAll("id").map(String); const del = fd.getAll("del").map(String); const open = fd.getAll("open").map(String); const g = (k: string, i: number) => String(fd.getAll(k)[i] ?? "").trim();
  const jobs: Job[] = ids.map((id, i) => ({ id, title: g("title", i), department: g("department", i), location: g("location", i) || "Gazipur, Bangladesh", type: g("type", i) || "Full-time", summary: g("summary", i), requirements: g("requirements", i), open: open.includes(id) })).filter((j) => j.title && !del.includes(j.id));
  const nt = s(fd, "newTitle");
  if (nt) jobs.push({ id: "j" + Date.now().toString(36), title: nt, department: s(fd, "newDepartment"), location: s(fd, "newLocation") || "Gazipur, Bangladesh", type: s(fd, "newType") || "Full-time", summary: s(fd, "newSummary"), requirements: s(fd, "newRequirements"), open: true });
  c.jobs = jobs; await saveContent(c); refresh(); revalidatePath("/admin/careers");
}

// ── Documents ──
export async function saveDocuments(fd: FormData) {
  await requireAdmin(); const c = await loadFresh();
  const ids = fd.getAll("id").map(String);
  const docs: DocItem[] = ids.map((id, i) => ({
    id, title: String(fd.getAll("title")[i] ?? "").trim(), type: String(fd.getAll("type")[i] ?? "PDF").trim(), desc: String(fd.getAll("desc")[i] ?? "").trim(),
    url: String(fd.getAll("url")[i] ?? "").trim(), version: String(fd.getAll("version")[i] ?? "").trim(), revised: String(fd.getAll("revised")[i] ?? "").trim(),
    access: (String(fd.getAll("access")[i]) === "public" ? "public" : "request") as "public" | "request",
  })).filter((d) => d.title && fd.getAll("del").map(String).indexOf(d.id) === -1);
  const nt = s(fd, "newTitle");
  if (nt) docs.push({ id: "d" + Date.now().toString(36), title: nt, type: s(fd, "newType") || "PDF", desc: s(fd, "newDesc"), url: s(fd, "newUrl"), version: "", revised: "", access: s(fd, "newUrl") ? "public" : "request" });
  c.documents = docs; await saveContent(c); refresh(); revalidatePath("/admin/documents");
}
