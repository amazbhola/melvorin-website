import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, ProductCard, CtaBand, SecHead } from "@/components/Bits";
import { Arrow, Check, divisionIcon } from "@/components/Icons";
import { industries, divisions as baseDivisions } from "@/data/site";
import { getCategories, getDivisions, getProducts } from "@/lib/content";

export const generateStaticParams = () => baseDivisions.map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const d = (await getDivisions()).find((x) => x.slug === slug);
  return d ? { title: d.name, description: d.summary, openGraph: d.image?.startsWith("/") ? { images: [d.image] } : undefined } : {};
}
export default async function Division({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [divisions, cats, products] = await Promise.all([getDivisions(), getCategories(), getProducts()]);
  const d = divisions.find((x) => x.slug === slug); if (!d) notFound();
  const myCats = cats.filter((c) => (c.division ?? "textile-chemicals") === d.slug);
  const myProducts = products.filter((p) => myCats.some((c) => c.slug === p.category));
  const Ic = divisionIcon[d.icon] ?? divisionIcon.compass;
  const idx = divisions.findIndex((x) => x.slug === d.slug);
  const next = divisions[(idx + 1) % divisions.length];
  const relIndustries = industries.filter((i) => (d.active ? i.active : !i.active)).slice(0, d.active ? 4 : 3);
  return (
    <>
      <PageHero eyebrow={`Division ${d.no} · ${d.status}`} title={d.name} text={d.summary} crumbs={[["Our Business", "/divisions"], [d.name]]} image={d.image} />
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <div className="eyebrow">Overview</div>
            <h2 style={{ fontSize: "clamp(26px,3.2vw,40px)", margin: "16px 0 20px" }}>{d.active ? "Our initial operational business." : d.status === "Future Expansion" ? "A possible future direction." : "A planned business expansion."}</h2>
            <p className="lead">{d.detail}</p>
            <ul className="checks">{d.applications.map((a) => (<li key={a}><Check /><span>{a}</span></li>))}</ul>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              {d.active ? (<><Link href="/products" className="btn btn-primary">View products <Arrow /></Link><Link href="/contact?type=rfq" className="btn btn-ghost">Request a quote</Link></>)
                : (<Link href={`/contact?type=general&product=${encodeURIComponent(d.name + " — register interest")}`} className="btn btn-primary">Register interest <Arrow /></Link>)}
            </div>
          </div>
          <div className="reveal d1 card dstat">
            <div className="ico"><Ic /></div>
            <h3>{d.name}</h3>
            <table className="spec"><tbody>
              <tr><th>Division</th><td>{d.no} of {divisions.length}</td></tr>
              <tr><th>Status</th><td><span className={`badge ${d.active ? "live" : ""}`}>{d.status}</span></td></tr>
              <tr><th>Product areas</th><td>{d.categories.length}</td></tr>
              <tr><th>Primary audience</th><td>{d.audience.slice(0, 3).join(", ")}</td></tr>
            </tbody></table>
            {!d.active && <div className="notice" style={{ marginTop: 18 }}>Planned and future divisions are strategic directions, subject to capability development, market validation and operational readiness. They are not currently operating businesses.</div>}
          </div>
        </div>
      </section>

      <section className="section grey">
        <div className="container">
          <SecHead eyebrow={d.active ? "Product Categories" : "Potential Product Categories"} title={d.active ? "What this division offers." : "Where this division may develop."} text={d.active ? "Our portfolio is organized by process stage and application." : "Categories below are indicative and will be introduced only after technical validation."} />
          <div className="grid g3">
            {d.categories.map((c, i) => (
              <div key={c.title} className={`card reveal d${(i % 3) + 1}`}>
                <h3 style={{ fontSize: 19, marginBottom: 14 }}>{c.title}</h3>
                <ul className="mini">{c.items.map((it) => (<li key={it}><Check />{it}</li>))}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {myProducts.length > 0 && (
        <section className="section">
          <div className="container">
            <SecHead eyebrow="Product Portfolio" title={d.active ? "Featured products" : "Products"} text="Request the product-specific TDS and SDS. Confirm suitability by a representative process trial." />
            <div className="chips">{myCats.map((c) => (<Link key={c.slug} href={`/products?category=${c.slug}`} className="tab">{c.name}</Link>))}</div>
            <div className="grid g4 rail">{myProducts.filter((p) => p.kind === "auxiliary").slice(0, 8).map((p) => (<ProductCard key={p.slug} p={p} cats={cats} />))}</div>
            <div style={{ marginTop: 36, textAlign: "center" }}><Link href="/products" className="btn btn-primary">View all {myProducts.length} products <Arrow /></Link></div>
          </div>
        </section>
      )}

      <section className={`section ${myProducts.length ? "grey" : ""}`}>
        <div className="container">
          <SecHead eyebrow="Target Industries" title="Who this division serves." />
          <div className="chips big">{d.audience.map((a) => (<span key={a} className="tab on-soft">{a}</span>))}</div>
          <div className="grid g3" style={{ marginTop: 28 }}>{relIndustries.map((i) => (<Link key={i.slug} href={`/industries/${i.slug}`} className="card"><h3>{i.name}</h3><p>{i.blurb}</p></Link>))}</div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Link href={`/divisions/${next.slug}`} className="nextdiv">
            <span><small>Next division</small><b>{next.no} · {next.name}</b></span><Arrow />
          </Link>
        </div>
      </section>
      <CtaBand title={`Interested in ${d.name}?`} text="Our team will connect you with the right people." />
    </>
  );
}
