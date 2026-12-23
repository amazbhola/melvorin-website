"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { deleteEnquiry, getEnquiry, updateEnquiry, Enquiry } from "@/lib/db";
import { CONTENT_TAG, DocItem, loadFresh, saveContent } from "@/lib/content";
import { categories, products as baseProducts, Product } from "@/data/site";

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
    storage: s(fd, "storage") || undefined, shelfLife: s(fd, "shelfLife") || undefined, specs: s(fd, "specs") || undefined,
    tdsUrl: s(fd, "tdsUrl") || undefined, sdsUrl: s(fd, "sdsUrl") || undefined, hidden: fd.get("hidden") === "on",
  };
  if (isNew) {
    const cat = s(fd, "category");
    if (!categories.some((x) => x.slug === cat) || baseProducts.some((p) => p.slug === slug) || c.customProducts.some((p) => p.slug === slug)) return;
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
export async function saveDivision(fd: FormData) {
  await requireAdmin(); const c = await loadFresh(); const slug = s(fd, "slug");
  c.divisionOverrides[slug] = { active: fd.get("active") === "on", status: s(fd, "status") as never, summary: s(fd, "summary") || undefined };
  await saveContent(c); refresh(); revalidatePath("/admin/divisions");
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
