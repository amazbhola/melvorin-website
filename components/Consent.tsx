"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
const GA = process.env.NEXT_PUBLIC_GA_ID;
export default function Consent() {
  const [c, setC] = useState<string | null>("pending");
  useEffect(() => { setC(localStorage.getItem("mlv-consent")); }, []);
  const set = (v: string) => { localStorage.setItem("mlv-consent", v); setC(v); };
  if (!GA) return null;
  return (
    <>
      {c === "yes" && (<><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" /><Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`}</Script></>)}
      {c === null && (
        <div role="dialog" aria-label="Cookie consent" style={{ position: "fixed", left: 20, bottom: 20, zIndex: 90, maxWidth: 420, background: "#fff", border: "1px solid var(--line)", borderRadius: 16, padding: 20, boxShadow: "var(--shadow-lg)" }}>
          <p style={{ fontSize: 14, marginBottom: 14 }}>We use analytics cookies to understand how the site is used. See our <a href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</a>.</p>
          <div style={{ display: "flex", gap: 10 }}><button className="btn btn-primary btn-sm" onClick={() => set("yes")}>Accept</button><button className="btn btn-ghost btn-sm" onClick={() => set("no")}>Decline</button></div>
        </div>)}
    </>
  );
}
