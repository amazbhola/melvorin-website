import Link from "next/link";
import { getCategory } from "@/data/site";
import { getContent, mergeProducts, loadFresh } from "@/lib/content";
import { toggleHidden } from "../../actions";

export default async function Prods({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const c = await loadFresh();
  const list = mergeProducts(c, true);
  return (
    <>
      <h1>Products</h1><p className="sub">Edit details, add TDS/SDS links, change availability, hide or add products. Changes go live within seconds.</p>
      {saved && <div className="ok">Saved. The website has been refreshed.</div>}
      <div className="tools"><Link href="/admin/products/new" className="btn btn-primary">+ Add product</Link></div>
      <div className="panel"><table><thead><tr><th>Code</th><th>Name</th><th>Category</th><th>Availability</th><th>TDS / SDS</th><th>Visible</th><th></th></tr></thead><tbody>
        {list.map((p) => (<tr key={p.slug} style={p.hidden ? { opacity: .55 } : undefined}>
          <td className="mono">{p.code}</td><td><b>{p.name}</b>{p.custom && <span className="st" style={{ marginLeft: 8 }}>custom</span>}</td><td>{getCategory(p.category)?.name}</td><td>{p.availability || "On enquiry"}</td>
          <td>{p.tdsUrl ? "TDS ✓" : "—"} / {p.sdsUrl ? "SDS ✓" : "—"}</td>
          <td><form action={toggleHidden}><input type="hidden" name="slug" value={p.slug} /><input type="hidden" name="hide" value={p.hidden ? "0" : "1"} /><button className="st" style={{ cursor: "pointer" }}>{p.hidden ? "Hidden — show" : "Shown — hide"}</button></form></td>
          <td><Link href={`/admin/products/${p.slug}`} style={{ color: "var(--blue)", fontWeight: 600 }}>Edit</Link></td></tr>))}
      </tbody></table></div>
    </>
  );
}
