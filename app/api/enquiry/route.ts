import { NextResponse } from "next/server";
import { enquiryTypes } from "@/data/site";
import { dbReady, saveEnquiry } from "@/lib/db";

export const runtime = "nodejs";
const hits = new Map<string, number[]>();

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  try {
    const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
    if (recent.length >= 5) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
    hits.set(ip, [...recent, now]);

    const fd = await req.formData();
    const g = (k: string) => String(fd.get(k) ?? "").trim().slice(0, 4000);
    // spam traps: honeypot + too-fast submit
    if (g("website") || Number(g("elapsed")) < 2500) return NextResponse.json({ ok: true, reference: "MLV-0000" });

    const type = enquiryTypes.find((t) => t.id === g("type"));
    if (!type) return NextResponse.json({ error: "Invalid enquiry type." }, { status: 400 });
    if (g("name").length < 2 || g("company").length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g("email")) || g("message").length < 10)
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });

    const reference = "MLV-" + now.toString(36).toUpperCase().slice(-6);
    const rows: [string, string][] = [
      ["Reference", reference], ["Type", type.label], ["Name", g("name")], ["Company", g("company")], ["Designation", g("designation")],
      ["Country", g("country")], ["Email", g("email")], ["Phone / WhatsApp", `${g("dial")} ${g("phone")}`], ["Industry", g("industry")],
      [type.id === "career" ? "Position applied for" : "Required product", g("product")], ["Monthly consumption", g("volume")], ["Technical requirements", g("tech")], ["Message", g("message")],
    ];
    const html = `<h2>New ${esc(type.label)} — ${reference}</h2><table cellpadding="8" style="border-collapse:collapse;font-family:Arial">${rows
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `<tr><td style="border:1px solid #dde;font-weight:bold;background:#f4f7fb">${esc(k)}</td><td style="border:1px solid #dde">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>`;

    const fileObj = fd.get("file");
    let stored = false;
    if (dbReady) {
      try {
        await saveEnquiry({ id: reference, createdAt: new Date(now).toISOString(), type: type.id, typeLabel: type.label, name: g("name"), company: g("company"), designation: g("designation"), country: g("country"), email: g("email"), phone: `${g("dial")} ${g("phone")}`.trim(), industry: g("industry"), product: g("product"), volume: g("volume"), tech: g("tech"), message: g("message"), fileName: fileObj instanceof File && fileObj.size ? fileObj.name : undefined, status: "new", notes: [] });
        stored = true;
      } catch (e) { console.error("saveEnquiry failed", e); }
    }
    const key = process.env.RESEND_API_KEY;
    const to = (process.env.ENQUIRY_TO ?? "info@melvorin.com").split(",").map((s) => s.trim());
    const from = process.env.ENQUIRY_FROM ?? "Melvorin Website <onboarding@resend.dev>";
    if (key) {
      const file = fd.get("file");
      const attachments: { filename: string; content: string }[] = [];
      if (file instanceof File && file.size > 0 && file.size <= 4 * 1024 * 1024) attachments.push({ filename: file.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await file.arrayBuffer()).toString("base64") });
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: g("email"), subject: `[${type.short}] ${g("company")} — ${reference}`, html, attachments }),
      });
      if (!r.ok) { console.error("Resend error", r.status, await r.text()); if (stored) return NextResponse.json({ ok: true, reference }); return NextResponse.json({ error: "We could not deliver your enquiry. Please email info@melvorin.com." }, { status: 502 }); }
    } else if (!stored) {
      console.log("[enquiry – no RESEND_API_KEY set, logged only]", reference, Object.fromEntries(rows));
    }
    return NextResponse.json({ ok: true, reference });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Unexpected error. Please try again." }, { status: 500 });
  }
}
