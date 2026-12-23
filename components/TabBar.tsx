"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Company } from "@/data/site";
import { Arrow, Briefcase, Close, Flask, Globe, Grid, Home, Info, Layers, Leaf, Mail, News, Phone, Shield, Beaker, File, WhatsApp } from "./Icons";
import type { DivLink } from "./Header";

const tiles = [
  { href: "/about", label: "About", I: Info },
  { href: "/industries", label: "Industries", I: Globe },
  { href: "/research-development", label: "R&D", I: Beaker },
  { href: "/manufacturing-quality", label: "Quality", I: Shield },
  { href: "/sustainability", label: "Sustainability", I: Leaf },
  { href: "/career", label: "Career", I: Briefcase },
  { href: "/news", label: "News", I: News },
  { href: "/resources", label: "Resources", I: File },
];

export default function TabBar({ company, divisions }: { company: Company; divisions: DivLink[] }) {
  const path = usePathname();
  const [more, setMore] = useState(false);
  useEffect(() => setMore(false), [path]);
  useEffect(() => { document.body.classList.toggle("sheet-open", more); return () => document.body.classList.remove("sheet-open"); }, [more]);
  const is = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));
  const main = ["/", "/divisions", "/products", "/contact"];
  const moreActive = !main.some(is);
  const tabs = [
    { href: "/", label: "Home", I: Home },
    { href: "/divisions", label: "Business", I: Layers },
    { href: "/products", label: "Products", I: Flask },
    { href: "/contact", label: "Contact", I: Mail },
  ];
  return (
    <>
      <nav className="tabbar" aria-label="App navigation">
        {tabs.map(({ href, label, I }) => (
          <Link key={href} href={href} className={`tab-i ${is(href) ? "on" : ""}`} aria-current={is(href) ? "page" : undefined}><span className="pill"><I /></span><span className="lb">{label}</span></Link>
        ))}
        <button className={`tab-i ${more || moreActive ? "on" : ""}`} onClick={() => setMore((v) => !v)} aria-expanded={more} aria-label="More"><span className="pill"><Grid /></span><span className="lb">More</span></button>
      </nav>
      <div className={`sheet-bg ${more ? "open" : ""}`} onClick={() => setMore(false)} />
      <div className={`sheet ${more ? "open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!more} aria-label="More">
        <div className="grab" />
        <div className="sheet-h"><b>Melvorin Industries</b><button onClick={() => setMore(false)} aria-label="Close"><Close /></button></div>
        <div className="quick">
          <a href={`tel:+${company.phoneRaw}`}><Phone />Call</a>
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp />WhatsApp</a>
          <a href={`mailto:${company.email}`}><Mail />Email</a>
          <Link href="/contact?type=rfq"><Arrow />Get Quote</Link>
        </div>
        <div className="tiles">{tiles.map(({ href, label, I }) => (<Link key={href} href={href} className={is(href) ? "on" : ""}><I />{label}</Link>))}</div>
        <div className="sheet-sub">Our Business</div>
        <div className="dlist">{divisions.map((d) => { return (<Link key={d.slug} href={`/divisions/${d.slug}`}><em>{d.no}</em><span>{d.short}</span><i className={d.active ? "live" : ""}>{d.active ? "Live" : "Planned"}</i></Link>); })}</div>
      </div>
    </>
  );
}
