import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Arrow } from "./Icons";
import ProductPack from "./ProductPack";
import { categories, Product } from "@/data/site";

export function PageHero({ eyebrow, title, text, crumbs, image }: { eyebrow?: string; title: string; text?: string; crumbs?: [string, string?][]; image?: string }) {
  return (
    <section className="page-hero">
      {image && <div className="bgimg"><Image src={image} alt="" fill sizes="100vw" priority style={{ objectFit: "cover" }} /></div>}
      <div className="container">
        <div className="crumbs"><Link href="/">Home</Link>{crumbs?.map(([l, h], i) => (<React.Fragment key={i}><span>/</span>{h ? <Link href={h}>{l}</Link> : l}</React.Fragment>))}</div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

export function SecHead({ eyebrow, title, text, center }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`sec-head reveal ${center ? "center" : ""}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function CtaBand({ title, text, primary = ["Request a Quote", "/contact?type=rfq"], secondary = ["Contact Technical Team", "/contact?type=technical"] }: { title: string; text: string; primary?: [string, string]; secondary?: [string, string] }) {
  return (
    <section className="section tight">
      <div className="container">
        <div className="cta-band reveal">
          <div><h2>{title}</h2><p>{text}</p></div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href={primary[1]} className="btn btn-cyan">{primary[0]} <Arrow /></Link>
            <Link href={secondary[1]} className="btn btn-outline-light">{secondary[0]}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const cat = categories.find((c) => c.slug === p.category)!;
  return (
    <Link href={`/products/${p.slug}`} className="pcard">
      <div className="pic"><ProductPack form={p.form} tone={cat.tone} code={p.code} name={p.name} id={`c${p.slug}`} /></div>
      <div className="body">
        <span className="code">{p.code}</span>
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <div className="foot"><span className={`tag ${cat.tone}`}>{({ "pre-treatment": "Pre-Treatment", dyeing: "Dyeing", washing: "Washing", enzymes: "Enzymes", softeners: "Softeners", "raw-materials": "Raw Material" } as Record<string,string>)[cat.slug]}</span><span className="arrow-link">Details <Arrow /></span></div>
      </div>
    </Link>
  );
}
