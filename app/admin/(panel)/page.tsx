import Link from "next/link";
import { listEnquiries } from "@/lib/db";
import { getContent, mergeDivisions, mergeProducts } from "@/lib/content";

export default async function Dash() {
  const enq = await listEnquiries(200).catch(() => []);
  const c = await getContent();
  const prods = mergeProducts(c, true);
  const week = Date.now() - 7 * 864e5;
  return (
    <>
      <h1>Dashboard</h1><p className="sub">Overview of enquiries and catalogue.</p>
      <div className="kpis">
        <div className="kpi"><b>{enq.filter((e) => e.status === "new").length}</b><span>New enquiries</span></div>
        <div className="kpi"><b>{enq.filter((e) => Date.parse(e.createdAt) > week).length}</b><span>Last 7 days</span></div>
        <div className="kpi"><b>{prods.filter((p) => !p.hidden).length}</b><span>Published products</span></div>
        <div className="kpi"><b>{mergeDivisions(c).length}</b><span>Visible divisions</span></div>
      </div>
      <div className="panel"><h3 style={{ marginBottom: 12 }}>Latest enquiries</h3>
        <table><thead><tr><th>Ref</th><th>Type</th><th>Company</th><th>Country</th><th>Status</th><th>Received</th></tr></thead><tbody>
          {enq.slice(0, 8).map((e) => (<tr key={e.id}><td><Link href={`/admin/enquiries/${e.id}`} className="mono" style={{ color: "var(--blue)" }}>{e.id}</Link></td><td>{e.typeLabel}</td><td>{e.company}</td><td>{e.country}</td><td><span className={`st ${e.status}`}>{e.status}</span></td><td className="muted">{new Date(e.createdAt).toLocaleString("en-GB")}</td></tr>))}
          {!enq.length && <tr><td colSpan={6} className="muted">No enquiries yet.</td></tr>}
        </tbody></table>
      </div>
    </>
  );
}
