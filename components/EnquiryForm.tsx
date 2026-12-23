"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { enquiryTypes, EnquiryTypeId } from "@/data/site";
import { countries } from "@/lib/countries";
import { Arrow, Check } from "./Icons";

export default function EnquiryForm({ initialType = "rfq", initialProduct = "", options = [] }: { initialType?: string; initialProduct?: string; options?: string[] }) {
  const valid = enquiryTypes.some((t) => t.id === initialType) ? (initialType as EnquiryTypeId) : "rfq";
  const [type, setType] = useState<EnquiryTypeId>(valid);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "bad">("idle");
  const [msg, setMsg] = useState("");
  const [errs, setErrs] = useState<Record<string, string>>({});
  const t0 = useRef(Date.now());
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => setType(valid), [valid]);
  const meta = enquiryTypes.find((t) => t.id === type)!;
  const career = type === "career";
  const showProduct = ["rfq", "sample", "technical", "distributor", "general", "career"].includes(type);
  const showVolume = ["rfq", "sample", "distributor", "international"].includes(type);
  const opts = options;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    const g = (k: string) => String(fd.get(k) ?? "").trim();
    if (g("name").length < 2) er.name = "Please enter your name.";
    if (g("company").length < 2) er.company = "Please enter your company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g("email"))) er.email = "Enter a valid email address.";
    if (g("phone").replace(/\D/g, "").length < 6) er.phone = "Enter a valid phone / WhatsApp number.";
    if (!g("country")) er.country = "Select your country.";
    if (g("message").length < 10) er.message = "Please describe your requirement (min. 10 characters).";
    const f = fd.get("file") as File | null;
    if (f && f.size > 4 * 1024 * 1024) er.file = "File must be 4 MB or smaller.";
    setErrs(er);
    if (Object.keys(er).length) return;
    fd.set("type", type); fd.set("elapsed", String(Date.now() - t0.current));
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong.");
      setState("ok"); setMsg(j.reference); ref.current?.reset();
    } catch (x: any) { setState("bad"); setMsg(x.message); }
  }
  const Err = ({ k }: { k: string }) => (errs[k] ? <div className="err">{errs[k]}</div> : null);

  return (
    <div className="form-wrap">
      <div className="tabs" role="tablist" aria-label="Enquiry type">
        {enquiryTypes.map((t) => (<button key={t.id} type="button" role="tab" aria-selected={t.id === type} className={`tab ${t.id === type ? "on" : ""}`} onClick={() => { setType(t.id); setState("idle"); }}>{t.short}</button>))}
      </div>
      <h3 style={{ fontSize: 24, marginBottom: 6 }}>{meta.label}</h3>
      <p className="note" style={{ marginBottom: 26 }}>{meta.desc}</p>
      {state === "ok" ? (
        <div className="alert ok" role="status"><b style={{ display: "flex", gap: 8, alignItems: "center" }}><Check className="" /> Thank you — your enquiry has been received.</b><p style={{ marginTop: 8 }}>Reference <b>{msg}</b>. Our team will respond within one business day.</p><button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} onClick={() => setState("idle")}>Send another enquiry</button></div>
      ) : (
        <form ref={ref} onSubmit={submit} noValidate>
          <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <div className="fgrid">
            <div className="field"><label htmlFor="name">Full name <i>*</i></label><input id="name" name="name" autoComplete="name" /><Err k="name" /></div>
            <div className="field"><label htmlFor="company">{career ? "Current organization / institute" : "Company name"} <i>*</i></label><input id="company" name="company" autoComplete="organization" /><Err k="company" /></div>
            <div className="field"><label htmlFor="designation">Designation</label><input id="designation" name="designation" autoComplete="organization-title" /></div>
            <div className="field"><label htmlFor="country">Country <i>*</i></label>
              <select id="country" name="country" defaultValue="Bangladesh">{countries.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}</select><Err k="country" /></div>
            <div className="field"><label htmlFor="email">Email address <i>*</i></label><input id="email" name="email" type="email" autoComplete="email" /><Err k="email" /></div>
            <div className="field"><label htmlFor="phone">Phone / WhatsApp <i>*</i></label>
              <div className="phone-row"><select name="dial" aria-label="Country code" defaultValue="+880">{[...new Set(countries.map((c) => c.dial))].map((d) => <option key={d} value={d}>{d}</option>)}</select><input id="phone" name="phone" type="tel" autoComplete="tel-national" /></div><Err k="phone" /></div>
            <div className="field"><label htmlFor="industry">Industry</label>
              <select id="industry" name="industry" defaultValue=""><option value="">Select industry</option>{["Textile & Garments", "Dyeing & Finishing", "Denim & Laundry", "Knit & Woven Processing", "Printing & Finishing", "Distributor / Trader", "Other"].map((i) => <option key={i}>{i}</option>)}</select></div>
            {showProduct && (<div className="field"><label htmlFor="product">{career ? "Position applied for" : "Required product"}</label><input id="product" name="product" list={career ? undefined : "plist"} defaultValue={initialProduct} placeholder={career ? "e.g. Chemist, Sales Executive, General application" : "Search by name or code"} /><datalist id="plist">{opts.map((o) => <option key={o} value={o} />)}</datalist></div>)}
            {showVolume && (<div className="field"><label htmlFor="volume">Estimated monthly consumption</label><input id="volume" name="volume" placeholder="e.g. 2,000 kg / month" /></div>)}
            {!career && <div className="field full"><label htmlFor="tech">Technical requirements</label><input id="tech" name="tech" placeholder="Substrate, process, machine, target result…" /></div>}
            <div className="field full"><label htmlFor="message">Message <i>*</i></label><textarea id="message" name="message" placeholder="Tell us what you need…" /><Err k="message" /></div>
            <div className="field full"><label htmlFor="file">{career ? "CV / Resume (PDF, max 4 MB)" : "Attachment (optional, max 4 MB)"}</label><input id="file" name="file" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg" /><Err k="file" /></div>
          </div>
          <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 26, flexWrap: "wrap" }}>
            <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Submit enquiry"} <Arrow /></button>
            <span className="note">By submitting you agree to our <a href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</a>.</span>
          </div>
          {state === "bad" && <div className="alert bad" role="alert">{msg || "Could not send. Please try again or email us directly."}</div>}
        </form>
      )}
    </div>
  );
}
