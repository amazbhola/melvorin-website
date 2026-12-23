import { notFound } from "next/navigation";
import Link from "next/link";
import { getEnquiry } from "@/lib/db";
import { deleteEnquiryAction, updateEnquiryAction } from "../../../actions";

export default async function One({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const e = await getEnquiry(id); if (!e) notFound();
  const rows: [string, string][] = [["Type", e.typeLabel], ["Name", e.name], ["Company", e.company], ["Designation", e.designation], ["Country", e.country], ["Email", e.email], ["Phone / WhatsApp", e.phone], ["Industry", e.industry], ["Product", e.product], ["Monthly consumption", e.volume], ["Technical requirements", e.tech], ["Attachment", e.fileName ?? ""], ["Received", new Date(e.createdAt).toLocaleString("en-GB")]];
  return (
    <>
      <p><Link href="/admin/enquiries" className="muted">← All enquiries</Link></p>
      <h1>Enquiry <span className="mono">{e.id}</span> <span className={`st ${e.status}`}>{e.status}</span></h1>
      <div className="row" style={{ marginTop: 20, alignItems: "start" }}>
        <div className="panel"><table><tbody>{rows.filter(([, v]) => v).map(([k, v]) => (<tr key={k}><td className="muted" style={{ width: 170 }}>{k}</td><td>{k === "Email" ? <a href={`mailto:${v}`} style={{ color: "var(--blue)" }}>{v}</a> : v}</td></tr>))}
          <tr><td className="muted">Message</td><td style={{ whiteSpace: "pre-wrap" }}>{e.message}</td></tr></tbody></table></div>
        <div>
          <form action={updateEnquiryAction} className="panel"><input type="hidden" name="id" value={e.id} />
            <div className="f"><label>Status</label><select name="status" defaultValue={e.status}>{["new", "in-progress", "quoted", "won", "lost", "closed"].map((s) => <option key={s}>{s}</option>)}</select></div>
            <div className="f"><label>Add internal note</label><textarea name="note" placeholder="Visible to staff only" /></div>
            <button className="btn btn-primary">Save</button>
          </form>
          <div className="panel"><h3 style={{ marginBottom: 10 }}>Internal notes</h3>{e.notes.length ? e.notes.slice().reverse().map((n, i) => (<p key={i} style={{ marginBottom: 12 }}><span className="muted" style={{ fontSize: 12 }}>{new Date(n.at).toLocaleString("en-GB")}</span><br />{n.text}</p>)) : <p className="muted">No notes yet.</p>}</div>
          <form action={deleteEnquiryAction}><input type="hidden" name="id" value={e.id} /><button className="btn btn-danger">Delete enquiry</button></form>
        </div>
      </div>
    </>
  );
}
