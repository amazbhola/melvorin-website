import { loadFresh } from "@/lib/content";
import { saveJobs } from "../../actions";
export default async function Careers() {
  const jobs = (await loadFresh()).jobs;
  return (
    <>
      <h1>Career opportunities</h1><p className="sub">Open positions appear on the Career page with an Apply button. Applications arrive in Enquiries (type “Career”).</p>
      <form action={saveJobs}>
        {jobs.map((j) => (<div key={j.id} className="panel"><input type="hidden" name="id" value={j.id} />
          <div className="row three"><div className="f"><label>Position title</label><input type="text" name="title" defaultValue={j.title} /></div><div className="f"><label>Department</label><input type="text" name="department" defaultValue={j.department} /></div><div className="f"><label>Location</label><input type="text" name="location" defaultValue={j.location} /></div></div>
          <div className="row"><div className="f"><label>Type</label><input type="text" name="type" defaultValue={j.type} /></div><div className="f"><label>&nbsp;</label><label style={{ display: "flex", gap: 8, fontWeight: 400 }}><input type="checkbox" name="open" value={j.id} defaultChecked={j.open} /> Open (visible on website)</label></div></div>
          <div className="f"><label>Summary</label><textarea name="summary" defaultValue={j.summary} /></div><div className="f"><label>Requirements (one per line)</label><textarea name="requirements" defaultValue={j.requirements} /></div>
          <label className="muted" style={{ display: "flex", gap: 8 }}><input type="checkbox" name="del" value={j.id} /> Delete this position</label></div>))}
        {!jobs.length && <div className="panel muted">No positions yet. Add the first one below.</div>}
        <div className="panel"><h3 style={{ marginBottom: 12 }}>Add position</h3>
          <div className="row three"><div className="f"><label>Title</label><input type="text" name="newTitle" /></div><div className="f"><label>Department</label><input type="text" name="newDepartment" /></div><div className="f"><label>Location</label><input type="text" name="newLocation" placeholder="Gazipur, Bangladesh" /></div></div>
          <div className="f"><label>Type</label><input type="text" name="newType" placeholder="Full-time" /></div>
          <div className="f"><label>Summary</label><textarea name="newSummary" /></div><div className="f"><label>Requirements (one per line)</label><textarea name="newRequirements" /></div></div>
        <button className="btn btn-primary">Save all</button>
      </form>
    </>
  );
}
