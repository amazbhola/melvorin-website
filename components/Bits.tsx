import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Arrow, divisionIcon } from "./Icons";
import ProductPack from "./ProductPack";
import { categories, Category, Division, Product } from "@/data/site";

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

const shortCat: Record<string, string> = { "pre-treatment": "Pre-Treatment", dyeing: "Dyeing", washing: "Washing", enzymes: "Enzymes", softeners: "Softeners", "raw-materials": "Raw Material" };
export function ProductCard({ p, cats }: { p: Product; cats?: Category[] }) {
  const cat = (cats ?? categories).find((c) => c.slug === p.category) ?? { slug: p.category, name: p.category, tone: "slate" as const, prefix: "", blurb: "" };
  return (
    <Link href={`/products/${p.slug}`} className="pcard">
      <div className="pic">{p.imageUrl ? <img src={p.imageUrl} alt={p.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ProductPack form={p.form} tone={cat.tone} code={p.code} name={p.name} id={`c${p.slug}`} />}</div>
      <div className="body">
        <span className="code">{p.code}</span>
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <div className="foot"><span className={`tag ${cat.tone}`}>{shortCat[cat.slug] ?? cat.name}</span><span className="arrow-link">Details <Arrow /></span></div>
      </div>
    </Link>
  );
}

/** Local photos use next/image; admin-supplied remote URLs use a plain <img>. */
export function Pic({ src, alt = "", sizes = "(max-width:680px) 100vw, 400px", priority }: { src: string; alt?: string; sizes?: string; priority?: boolean }) {
  if (src.startsWith("/")) return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />;
}

export function DivisionCard({ d, i = 0, cta = "Explore Division" }: { d: Division; i?: number; cta?: string }) {
  const Ic = divisionIcon[d.icon] ?? divisionIcon.compass;
  return (
    <Link href={`/divisions/${d.slug}`} className={`dcard reveal d${(i % 3) + 1} ${d.active ? "live" : "future"}`}>
      <div className="dimg">
        {d.image ? <Pic src={d.image} /> : <div className="dfill" />}
        <span className="dno">{d.no}</span>
        <span className={`badge ${d.active ? "live" : ""}`}>{d.status}</span>
      </div>
      <div className="dbody">
        <div className="dicon"><Ic /></div>
        <h3>{d.name}</h3>
        <p>{d.summary}</p>
        <span className="arrow-link">{cta} <Arrow /></span>
      </div>
    </Link>
  );
}
