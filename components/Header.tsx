"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, Company } from "@/data/site";
import { Arrow, Chevron, Close, Mail, Menu, Phone } from "./Icons";

export type DivLink = { slug: string; name: string; short: string; no: string; active: boolean };

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="MELVORIN INDUSTRIES — home">
      <Image src="/brand/logo-mark.png" alt="" width={80} height={46} priority />
      <span className="brand-text"><b>MELVORIN</b><span>INDUSTRIES</span></span>
    </Link>
  );
}

export default function Header({ company, divisions, announcement, announcementLink }: { company: Company; divisions: DivLink[]; announcement?: string; announcementLink?: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dd, setDd] = useState(false);
  useEffect(() => { setOpen(false); setDd(false); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const act = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));
  const items = nav.filter((n) => n.href !== "/");
  return (
    <>
      {announcement && (
        <div className="announce">
          <div className="container">{announcementLink ? <Link href={announcementLink}>{announcement} <Arrow /></Link> : <span>{announcement}</span>}</div>
        </div>
      )}
      <div className="topbar">
        <div className="container">
          <div className="group">
            <a href={`tel:+${company.phoneRaw}`}><Phone />{company.phone}</a>
            <a href={`mailto:${company.email}`} className="hide-m"><Mail />{company.email}</a>
          </div>
          <div className="group right">
            <span className="hide-m">{company.headquarters} · Est. {company.established}</span>
            <span className="lang" aria-label="Language">EN</span>
          </div>
        </div>
      </div>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <Brand />
          <nav className="nav" aria-label="Main">
            {items.map((n) => n.dropdown ? (
              <div key={n.href} className={`has-dd ${dd ? "open" : ""}`} onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
                <Link href={n.href} className={act(n.href) ? "active" : ""} onFocus={() => setDd(true)}>{n.short}<Chevron className="chev" /></Link>
                <div className="dd" role="menu">
                  <div className="dd-in">
                    {divisions.map((d) => (
                      <Link key={d.slug} href={`/divisions/${d.slug}`} role="menuitem" onClick={() => setDd(false)}>
                        <em>{d.no}</em><span><b>{d.short}</b><small>{d.active ? "Operational" : "Planned"}</small></span>
                      </Link>
                    ))}
                    <Link href="/divisions" className="all" onClick={() => setDd(false)}>View all divisions <Arrow /></Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} className={act(n.href) ? "active" : ""}>{n.short}</Link>
            ))}
          </nav>
          <div className="cta">
            <Link href="/contact?type=rfq" className="btn btn-primary btn-sm">Request a Quote <Arrow /></Link>
            <a href={`tel:+${company.phoneRaw}`} className="callbtn" aria-label="Call Melvorin"><Phone /></a>
            <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <div className="mm-head"><Brand /><button className="burger" onClick={() => setOpen(false)} aria-label="Close menu"><Close /></button></div>
        {nav.map((n) => (<Link key={n.href} href={n.href} className="link">{n.label}</Link>))}
        <Link className="link" href="/news">News & Announcements</Link>
        <Link className="link" href="/resources">Resources</Link>
        <Link href="/contact?type=rfq" className="btn btn-primary">Request a Quote <Arrow /></Link>
      </div>
    </>
  );
}
