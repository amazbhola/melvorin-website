import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, ProductCard, CtaBand, SecHead } from "@/components/Bits";
import { Arrow, Check } from "@/components/Icons";
import { categories, industries } from "@/data/site";
import { getDivisions, getProducts } from "@/lib/content";
import { divisions as baseDivisions } from "@/data/site";

export const generateStaticParams = () => baseDivisions.map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const d = (await getDivisions()).find((x) => x.slug === slug); return d ? { title: d.name, description: d.summary } : {};
}
export default async function Division({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = (await getDivisions()).find((x) => x.slug === slug); if (!d) notFound();
  const products = await getProducts();
  const list = d.active ? products.filter((p) => p.kind === "auxiliary") : [];
  return (
    <>
      <PageHero eyebrow={`${d.series} · ${d.status}`} title={d.name} text={d.summary} crumbs={[["Business Divisions", "/divisions"], [d.name]]} />
      <section className="section">
        <div className="container split">
          <div className="reveal"><div className="eyebrow">Overview</div><h2 style={{ fontSize: "clamp(28px,3.2vw,40px)", margin: "16px 0 20px" }}>{d.active ? "Our initial business focus." : "A proposed direction."}</h2><p className="lead">{d.detail}</p>
            <ul className="checks">{d.applications.map((a) => (<li key={a}><Check /><span>{a}</span></li>))}</ul></div>
          <div className="reveal d1 card" style={{ padding: 40 }}>
            <h3 style={{ marginBottom: 18 }}>{d.active ? "Product categories" : "Development status"}</h3>
            {d.active ? (<ul>{categories.filter((c) => c.slug !== "raw-materials").map((c) => (<li key={c.slug} style={{ borderBottom: "1px solid var(--line)" }}><Link href={`/products?category=${c.slug}`} style={{ display: "flex", justifyContent: "space-between", padding: "14px 0" }}><span><b>{c.name}</b><br /><small style={{ color: "var(--muted)" }}>{c.blurb}</small></span><span className="tag">{c.count} products</span></Link></li>))}<li style={{ padding: "14px 0" }}><Link href="/products?category=raw-materials" style={{ display: "flex", justifyContent: "space-between" }}><b>Textile Raw Materials</b><span className="tag slate">10 materials</span></Link></li></ul>)
              : (<><p style={{ color: "var(--muted)", marginBottom: 18 }}>This division is part of MELVORIN’s long-term roadmap. Products will be published only after technical validation and commercial readiness.</p><div className="notice">Future divisions are proposed directions, subject to capability development, market validation, investment and operational readiness.</div><div style={{ marginTop: 22 }}><Link href="/contact?type=general" className="btn btn-primary btn-sm">Register interest <Arrow /></Link></div></>)}
          </div>
        </div>
      </section>
      {d.active && (<section className="section grey"><div className="container"><SecHead eyebrow="Product Portfolio" title="Textile auxiliaries" text="Request the product-specific TDS and SDS. Confirm suitability by a representative process trial." /><div className="grid g4">{list.slice(0, 8).map((p) => (<ProductCard key={p.slug} p={p} />))}</div><div style={{ marginTop: 40, textAlign: "center" }}><Link href="/products" className="btn btn-primary">View all {products.length} products <Arrow /></Link></div></div></section>)}
      <section className="section"><div className="container"><SecHead eyebrow="Industry Applications" title="Where this division applies." /><div className="grid g4">{industries.filter((i) => (d.active ? i.active : !i.active)).map((i) => (<Link key={i.slug} href={`/industries/${i.slug}`} className="card"><h3>{i.name}</h3><p>{i.blurb}</p></Link>))}</div></div></section>
      <CtaBand title={`Interested in ${d.name}?`} text="Our team will connect you with the right people." />
    </>
  );
}
