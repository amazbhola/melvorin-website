import Link from "next/link";
import { mergeCategories, mergeDivisions, mergeProducts, loadFresh } from "@/lib/content";
import { createCategory, deleteCategory, toggleHidden } from "../../actions";

export default async function Prods({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const c = await loadFresh();
  const list = mergeProducts(c, true);
  const cats = mergeCategories(c);
  const divs = mergeDivisions(c, true);
  return (
    <>
      <h1>Products</h1><p className="sub">Edit details, add TDS/SDS links, change availability, hide or add products. Changes go live within seconds.</p>
      {saved && <div className="ok">Saved. The website has been refreshed.</div>}
      <div className="tools"><Link href="/admin/products/new" className="btn btn-primary">+ Add product</Link></div>
      <div className="panel"><table><thead><tr><th>Code</th><th>Name</th><th>Category</th><th>Availability</th><th>TDS / SDS</th><th>Visible</th><th></th></tr></thead><tbody>
        {list.map((p) => (<tr key={p.slug} style={p.hidden ? { opacity: .55 } : undefined}>
          <td className="mono">{p.code}</td><td><b>{p.name}</b>{p.custom && <span className="st" style={{ marginLeft: 8 }}>custom</span>}</td><td>{cats.find((k) => k.slug === p.category)?.name ?? p.category}</td><td>{p.availability || "On enquiry"}</td>
          <td>{p.tdsUrl ? "TDS ✓" : "—"} / {p.sdsUrl ? "SDS ✓" : "—"}</td>
          <td><form action={toggleHidden}><input type="hidden" name="slug" value={p.slug} /><input type="hidden" name="hide" value={p.hidden ? "0" : "1"} /><button className="st" style={{ cursor: "pointer" }}>{p.hidden ? "Hidden — show" : "Shown — hide"}</button></form></td>
          <td><Link href={`/admin/products/${p.slug}`} style={{ color: "var(--blue)", fontWeight: 600 }}>Edit</Link></td></tr>))}
      </tbody></table></div>
      <div className="panel"><h3 style={{ marginBottom: 12 }}>Product categories</h3>
        <p className="muted" style={{ marginBottom: 12 }}>Built-in textile categories cannot be removed. Add categories for other divisions, then assign products to them.</p>
        <table><thead><tr><th>Name</th><th>Division</th><th></th></tr></thead><tbody>
          {cats.map((k) => (<tr key={k.slug}><td>{k.name}</td><td className="muted">{divs.find((d) => d.slug === (k.division ?? "textile-chemicals"))?.name}</td><td>{c.customCategories.some((x) => x.slug === k.slug) && !c.customProducts.some((p) => p.category === k.slug) && (<form action={deleteCategory}><input type="hidden" name="slug" value={k.slug} /><button className="st" style={{ cursor: "pointer" }}>Delete</button></form>)}</td></tr>))}
        </tbody></table>
        <form action={createCategory} style={{ marginTop: 18 }}><div className="row three"><div className="f"><label>New category name</label><input type="text" name="name" required /></div>
          <div className="f"><label>Division</label><select name="division">{divs.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
          <div className="f"><label>Colour</label><select name="tone">{["blue", "cyan", "teal", "green", "indigo", "slate"].map((t) => <option key={t}>{t}</option>)}</select></div></div>
          <div className="f"><label>Short description</label><input type="text" name="blurb" /></div><button className="btn btn-primary">Add category</button></form>
      </div>
    </>
  );
}