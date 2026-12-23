import Link from "next/link";
import { listEnquiries } from "@/lib/db";

export default async function Enq({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const { status = "all", q = "" } = await searchParams;
  const all = await listEnquiries().catch(() => []);
  const list = all.filter((e) => (status === "all" || e.status === status) && (!q || JSON.stringify(e).toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <h1>Enquiries</h1><p className="sub">{all.length} total · stored in your database and emailed to the configured recipients.</p>
      <form className="tools" method="get">
        <input type="text" name="q" defaultValue={q} placeholder="Search company, email, product…" style={{ maxWidth: 320 }} />
        <select name="status" defaultValue={status} style={{ maxWidth: 180 }}>{["all", "new", "in-progress", "quoted", "won", "lost", "closed"].map((s) => <option key={s}>{s}</option>)}</select>
        <button className="btn btn-primary">Filter</button>
        <a className="btn btn-ghost" href="/admin/enquiries/export">Export CSV</a>
      </form>
      <div className="panel"><table><thead><tr><th>Ref</th><th>Type</th><th>Contact</th><th>Product</th><th>Status</th><th>Received</th></tr></thead><tbody>
        {list.map((e) => (<tr key={e.id}><td><Link href={`/admin/enquiries/${e.id}`} className="mono" style={{ color: "var(--blue)" }}>{e.id}</Link></td><td>{e.typeLabel}</td><td><b>{e.name}</b><br /><span className="muted">{e.company} · {e.country}</span></td><td>{e.product || "—"}</td><td><span className={`st ${e.status}`}>{e.status}</span></td><td className="muted">{new Date(e.createdAt).toLocaleString("en-GB")}</td></tr>))}
        {!list.length && <tr><td colSpan={6} className="muted">Nothing found.</td></tr>}
      </tbody></table></div>
    </>
  );
}
