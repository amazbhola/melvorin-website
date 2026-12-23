import { loadFresh } from "@/lib/content";
import { defaultNews } from "@/data/site";
import { saveNews } from "../../actions";
export default async function NewsAdmin() {
  const c = await loadFresh(); const items = [...(c.news ?? defaultNews)].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <h1>News & announcements</h1><p className="sub">Items appear on the News page and the homepage (latest three).</p>
      <form action={saveNews}>
        {items.map((n) => (<div key={n.id} className="panel"><input type="hidden" name="id" value={n.id} />
          <div className="row three"><div className="f"><label>Title</label><input type="text" name="title" defaultValue={n.title} /></div><div className="f"><label>Date</label><input type="text" name="date" defaultValue={n.date} placeholder="YYYY-MM-DD" /></div><div className="f"><label>Category</label><input type="text" name="category" defaultValue={n.category} /></div></div>
          <div className="f"><label>Summary</label><textarea name="summary" defaultValue={n.summary} /></div>
          <div className="f"><label>Link (optional)</label><input type="text" name="link" defaultValue={n.link ?? ""} /></div>
          <label className="muted" style={{ display: "flex", gap: 8 }}><input type="checkbox" name="del" value={n.id} /> Delete this item</label></div>))}
        <div className="panel"><h3 style={{ marginBottom: 12 }}>Add news item</h3>
          <div className="row three"><div className="f"><label>Title</label><input type="text" name="newTitle" /></div><div className="f"><label>Date</label><input type="text" name="newDate" placeholder="YYYY-MM-DD (today if empty)" /></div><div className="f"><label>Category</label><input type="text" name="newCategory" placeholder="Corporate / Product / Event" /></div></div>
          <div className="f"><label>Summary</label><textarea name="newSummary" /></div><div className="f"><label>Link (optional)</label><input type="text" name="newLink" /></div></div>
        <button className="btn btn-primary">Save all</button>
      </form>
    </>
  );
}
