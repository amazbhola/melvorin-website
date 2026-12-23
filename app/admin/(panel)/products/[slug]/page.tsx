import { notFound } from "next/navigation";
import Link from "next/link";
import { loadFresh, mergeCategories, mergeProducts } from "@/lib/content";
import { deleteCustomProduct, saveProduct } from "../../../actions";

export default async function Edit({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const isNew = slug === "new";
  const fresh = await loadFresh();
  const categories = mergeCategories(fresh);
  const p = isNew ? undefined : mergeProducts(fresh, true).find((x) => x.slug === slug);
  if (!isNew && !p) notFound();
  const T = (name: string, label: string, v?: string, ph?: string) => (<div className="f"><label>{label}</label><input type="text" name={name} defaultValue={v ?? ""} placeholder={ph} /></div>);
  return (
    <>
      <p><Link href="/admin/products" className="muted">← Products</Link></p>
      <h1>{isNew ? "Add product" : p!.name}</h1><p className="sub">{isNew ? "Create a new product page." : <span className="mono">{p!.code}</span>}</p>
      <form action={saveProduct} className="panel">
        <input type="hidden" name="slug" value={isNew ? "" : slug} />
        {isNew ? (<div className="row three"><div className="f"><label>Product code *</label><input type="text" name="code" required placeholder="e.g. MLV-ADM-201" /></div>
          <div className="f"><label>Category *</label><select name="category">{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></div>
          <div className="f"><label>Pack type</label><select name="form"><option value="can">Container</option><option value="drum">Drum</option><option value="bag">Bag</option><option value="bottle">Bottle</option></select></div></div>) : null}
        {T("name", "Product name *", p?.name)}
        {T("imageUrl", "Product image URL (optional — replaces the generated pack-shot)", p?.imageUrl, "https://…")}
        <div className="f"><label>Overview</label><textarea name="summary" defaultValue={p?.summary} /></div>
        <div className="f"><label>Typical application</label><input type="text" name="application" defaultValue={p?.application} /></div>
        <div className="f"><label>Key features (one per line)</label><textarea name="features" defaultValue={p?.features.join("\n")} /></div>
        <div className="row">{T("availability", "Availability status", p?.availability, "e.g. Available · Coming soon · Made to order")}{T("dosage", "Recommended dosage", p?.dosage, "Only if validated")}</div>
        <div className="row">{T("packaging", "Packaging information", p?.packaging, "e.g. 25 kg / 50 kg / 200 kg")}{T("storage", "Storage conditions", p?.storage)}</div>
        <div className="row">{T("shelfLife", "Shelf life", p?.shelfLife, "e.g. 12 months")}<div className="f"><label>Technical specifications (publish validated values only)</label><textarea name="specs" defaultValue={p?.specs} placeholder={"Appearance: …\npH: …"} /></div></div>
        <div className="row">{T("tdsUrl", "TDS file link (public URL)", p?.tdsUrl, "https://…")}{T("sdsUrl", "SDS file link (public URL)", p?.sdsUrl, "https://…")}</div>
        <p className="muted" style={{ marginBottom: 14 }}>Tip: upload PDFs to Google Drive / Dropbox (anyone with link) and paste the link here.</p>
        <label style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 18 }}><input type="checkbox" name="hidden" defaultChecked={p?.hidden} /> Hide this product from the website</label>
        <button className="btn btn-primary">Save product</button>
      </form>
      {p?.custom && (<form action={deleteCustomProduct}><input type="hidden" name="slug" value={slug} /><button className="btn btn-danger">Delete this custom product</button></form>)}
    </>
  );
}
