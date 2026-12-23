import { getDocuments } from "@/lib/content";
import { loadFresh } from "@/lib/content";
import { resources } from "@/data/site";
import { saveDocuments } from "../../actions";
export default async function Docs() {
  const c = await loadFresh();
  const docs = c.documents ?? resources.map((r, i) => ({ id: `d${i}`, title: r.title, type: r.type, desc: r.desc, url: "", version: "", revised: "", access: "request" as const }));
  void getDocuments;
  return (
    <>
      <h1>Technical resources</h1><p className="sub">Catalogues, TDS, SDS, guides and certificates. “Public” documents show a Download button; “On request” ones route to the enquiry form. Add verified certificates here only once obtained.</p>
      <form action={saveDocuments}>
        {docs.map((d) => (<div key={d.id} className="panel"><input type="hidden" name="id" value={d.id} />
          <div className="row three"><div className="f"><label>Title</label><input type="text" name="title" defaultValue={d.title} /></div><div className="f"><label>Type</label><input type="text" name="type" defaultValue={d.type} /></div>
            <div className="f"><label>Access</label><select name="access" defaultValue={d.access}><option value="request">On request</option><option value="public">Public download</option></select></div></div>
          <div className="f"><label>Description</label><input type="text" name="desc" defaultValue={d.desc} /></div>
          <div className="row three"><div className="f"><label>File link (URL)</label><input type="text" name="url" defaultValue={d.url} placeholder="https://…" /></div><div className="f"><label>Version</label><input type="text" name="version" defaultValue={d.version} placeholder="1.0" /></div><div className="f"><label>Revision date</label><input type="text" name="revised" defaultValue={d.revised} placeholder="Dec 2026" /></div></div>
          <label className="muted" style={{ display: "flex", gap: 8 }}><input type="checkbox" name="del" value={d.id} /> Remove this document</label></div>))}
        <div className="panel"><h3 style={{ marginBottom: 12 }}>Add document</h3><div className="row three"><div className="f"><label>Title</label><input type="text" name="newTitle" /></div><div className="f"><label>Type</label><input type="text" name="newType" placeholder="PDF" /></div><div className="f"><label>File link</label><input type="text" name="newUrl" placeholder="https://…" /></div></div><div className="f"><label>Description</label><input type="text" name="newDesc" /></div></div>
        <button className="btn btn-primary">Save all</button>
      </form>
    </>
  );
}
