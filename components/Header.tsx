"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, nav } from "@/data/site";
import { Arrow, Close, Mail, Menu, Phone } from "./Icons";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="MELVORIN INDUSTRIES — home">
      <Image src="/brand/logo-mark.png" alt="" width={80} height={46} priority />
      <span className="brand-text"><b>MELVORIN</b><span>INDUSTRIES</span></span>
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const act = (h: string) => path === h || path.startsWith(h + "/");
  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="group">
            <a href={`tel:+${company.phoneRaw}`}><Phone />{company.phone}</a>
            <a href={`mailto:${company.email}`} className="hide-m"><Mail />{company.email}</a>
          </div>
          <div className="group right">
            <span className="hide-m">Textile Chemicals · Gazipur, Bangladesh</span>
            <span className="lang" aria-label="Language">EN</span>
          </div>
        </div>
      </div>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <Brand />
          <nav className="nav" aria-label="Main">
            {nav.map((n) => (<Link key={n.href} href={n.href} className={act(n.href) ? "active" : ""}>{n.label}</Link>))}
          </nav>
          <div className="cta">
            <Link href="/contact?type=rfq" className="btn btn-primary btn-sm">Request a Quote <Arrow /></Link>
            <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <div className="mm-head"><Brand /><button className="burger" onClick={() => setOpen(false)} aria-label="Close menu"><Close /></button></div>
        <Link className="link" href="/">Home</Link>
        {nav.map((n) => (<Link key={n.href} href={n.href} className="link">{n.label}</Link>))}
        <Link href="/contact?type=rfq" className="btn btn-primary">Request a Quote <Arrow /></Link>
      </div>
    </>
  );
}
