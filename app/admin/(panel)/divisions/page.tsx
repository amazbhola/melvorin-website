import { loadFresh, mergeDivisions } from "@/lib/content";
import { createDivision, deleteCustomDivision, saveDivision } from "../../actions";
const statuses = ["Initial Operational Business", "Planned Business Expansion", "Long-Term Business Development", "Future Expansion"];
const icons = ["flask", "building", "drop", "bottle", "sparkles", "wrench", "factory", "compass"];
export default async function Divs({ searchParams }: { searchParams: Promise<{ created?: string }> }) {
  const { created } = await searchParams; const c = await loadFresh(); const list = mergeDivisions(c, true);
  return (
    <>
      <h1>Business divisions</h1><p className="sub">Control which divisions are visible on the live website, edit their content and status, or create a new division. Changes go live within seconds.</p>
      {created && <div className="ok">Division created.</div>}
      {list.map((d) => (
        <form key={d.slug} action={saveDivision} className="panel" style={d.visible === false ? { opacity: .7 } : undefined}><input type="hidden" name="slug" value={d.slug} />
          <div className="row"><div><h3>{d.no} · {d.name} {d.custom && <span className="st">custom</span>}</h3><p className="muted mono">/divisions/{d.slug}</p></div>
            <div style={{ display: "grid", gap: 6, justifyContent: "end" }}>
              <label style={{ display: "flex", gap: 8 }}><input type="checkbox" name="visible" defaultChecked={d.visible !== false} /> Visible on website</label>
              <label style={{ display: "flex", gap: 8 }}><input type="checkbox" name="active" defaultChecked={d.active} /> Operational (shows “live” badge)</label></div></div>
          <div className="row" style={{ marginTop: 12 }}><div className="f"><label>Division name</label><input type="text" name="name" defaultValue={d.name} /></div>
            <div className="f"><label>Status label</label><select name="status" defaultValue={d.status}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></div></div>
          <div className="f"><label>Short summary</label><input type="text" name="summary" defaultValue={d.summary} /></div>
          <div className="f"><label>Detailed description</label><textarea name="detail" defaultValue={d.detail} /></div>
          <div className="f"><label>Image URL (optional — /images/… or https://…)</label><input type="text" name="image" defaultValue={d.image ?? ""} /></div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}><button className="btn btn-primary">Save</button></div></form>))}
      {c.customDivisions.map((d) => (<form key={d.slug} action={deleteCustomDivision} style={{ marginBottom: 12 }}><input type="hidden" name="slug" value={d.slug} /><button className="btn btn-danger">Delete custom division “{d.name}”</button></form>))}
      <form action={createDivision} className="panel"><h3 style={{ marginBottom: 12 }}>+ Create new division</h3>
        <div className="row"><div className="f"><label>Name *</label><input type="text" name="name" required /></div><div className="f"><label>Short name (menus)</label><input type="text" name="short" /></div></div>
        <div className="row three"><div className="f"><label>Status</label><select name="status">{statuses.map((s) => <option key={s}>{s}</option>)}</select></div><div className="f"><label>Icon</label><select name="icon">{icons.map((i) => <option key={i}>{i}</option>)}</select></div><div className="f"><label>Image URL</label><input type="text" name="image" placeholder="https://…" /></div></div>
        <div className="f"><label>Summary *</label><input type="text" name="summary" required /></div><div className="f"><label>Detailed description</label><textarea name="detail" /></div>
        <div className="f"><label>Product categories — one per line as “Category title: item, item, item”</label><textarea name="categories" placeholder={"Powder Coatings: Epoxy, Polyester, Hybrid\nAccessories: Hooks, Fittings"} /></div>
        <div className="row"><div className="f"><label>Applications (comma separated)</label><input type="text" name="applications" /></div><div className="f"><label>Target industries (comma separated)</label><input type="text" name="audience" /></div></div>
        <label style={{ display: "flex", gap: 8, marginBottom: 14 }}><input type="checkbox" name="active" /> Operational</label>
        <button className="btn btn-primary">Create division</button></form>
    </>
  );
}
