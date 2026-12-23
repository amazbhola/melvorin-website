import { divisions as base } from "@/data/site";
import { loadFresh } from "@/lib/content";
import { saveDivision } from "../../actions";
const statuses = ["Initial Business Focus", "Planned Expansion", "Future Division", "Planned Development"];
export default async function Divs() {
  const c = await loadFresh();
  return (
    <>
      <h1>Business divisions</h1><p className="sub">Mark a division active when it is operating; edit its status and summary. Active divisions show a live badge.</p>
      {base.map((b) => { const d = { ...b, ...(c.divisionOverrides[b.slug] ?? {}) }; return (
        <form key={b.slug} action={saveDivision} className="panel"><input type="hidden" name="slug" value={b.slug} />
          <div className="row"><div><h3>{b.name} <span className="muted" style={{ fontWeight: 400, fontSize: 14 }}>· {b.series}</span></h3></div>
            <label style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "flex-end" }}><input type="checkbox" name="active" defaultChecked={d.active} /> Active / operating</label></div>
          <div className="row" style={{ marginTop: 12 }}><div className="f"><label>Status label</label><select name="status" defaultValue={d.status}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></div>
            <div className="f"><label>Summary</label><input type="text" name="summary" defaultValue={d.summary} /></div></div>
          <button className="btn btn-primary">Save</button></form>); })}
    </>
  );
}
