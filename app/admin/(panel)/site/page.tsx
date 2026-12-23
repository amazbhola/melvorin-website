import { loadFresh } from "@/lib/content";
import { company } from "@/data/site";
import { saveSettings } from "../../actions";
export default async function SiteContent({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams; const s = (await loadFresh()).settings;
  const T = (name: keyof typeof s, label: string, ph?: string) => (<div className="f"><label>{label}</label><input type="text" name={name} defaultValue={s[name] ?? ""} placeholder={ph} /></div>);
  return (
    <>
      <h1>Site content</h1><p className="sub">Homepage banner, announcement bar and company contact details. Leave a field empty to use the default.</p>
      {saved && <div className="ok">Saved. The website has been refreshed.</div>}
      <form action={saveSettings}>
        <div className="panel"><h3 style={{ marginBottom: 14 }}>Homepage hero banner</h3>
          {T("heroTitle", "Headline", "Innovating Chemicals. Empowering Industries. Building the Future.")}
          <div className="f"><label>Introduction text</label><textarea name="heroText" defaultValue={s.heroText ?? ""} placeholder="Short company introduction shown under the headline" /></div>
          {T("heroImage", "Background image URL (optional)", "https://… or leave empty for the default textile image")}
          <p className="muted">Tip: end the headline sentences with a full stop — the last sentence is highlighted.</p></div>
        <div className="panel"><h3 style={{ marginBottom: 14 }}>Announcement bar</h3><div className="row">{T("announcement", "Message", "e.g. New product range now available")}{T("announcementLink", "Link (optional)", "/products")}</div><p className="muted">Shown at the very top of every page. Empty = hidden.</p></div>
        <div className="panel"><h3 style={{ marginBottom: 14 }}>Contact details</h3>
          <div className="row">{T("phone", "Phone / WhatsApp", company.phone)}{T("email", "Email", company.email)}</div>
          <div className="row">{T("address", "Business address", company.address)}{T("hours", "Business hours", company.hours)}</div>
          <div className="row">{T("facebook", "Facebook page URL", company.social.facebook)}{T("linkedin", "LinkedIn page URL", company.social.linkedin)}</div></div>
        <button className="btn btn-primary">Save changes</button>
      </form>
    </>
  );
}
