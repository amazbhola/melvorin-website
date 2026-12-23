import Link from "next/link";
import Image from "next/image";
import { categories, company, industries, research, roadmap, whyUs, enquiryTypes } from "@/data/site";
import { getDivisions, getProducts } from "@/lib/content";
import { Arrow, Beaker, Bulb, Check, divisionIcon, Flask, Handshake, Leaf, Shield, Users, Layers } from "@/components/Icons";
import { ProductCard, SecHead } from "@/components/Bits";

const featuredSlugs = ["mlv-tpt-03", "mlv-tdy-24", "mlv-tws-12", "mlv-ten-13", "mlv-tss-18", "mlv-tpt-25", "mlv-ten-01", "mlv-tss-20"];
const whyIcons = [Shield, Users, Bulb, Beaker, Leaf, Handshake];

export default async function Home() {
  const products = await getProducts();
  const divisions = await getDivisions();
  const featured = featuredSlugs.map((s) => products.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const aux = products.filter((p) => p.kind === "auxiliary").length;
  const raw = products.filter((p) => p.kind === "raw").length;
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"><Image src="/images/spools.jpg" alt="" fill priority sizes="100vw" style={{ objectFit: "cover" }} /></div>
        <div className="container">
          <div>
            <div className="eyebrow">Textile Chemicals · Bangladesh</div>
            <h1>Innovative Chemistry. <em>Industrial Excellence.</em></h1>
            <p className="lead">Developing chemical solutions for evolving industrial needs — beginning with practical textile auxiliaries, selected raw materials and hands-on technical support.</p>
            <div className="actions">
              <Link href="/products" className="btn btn-cyan">Explore Our Products <Arrow /></Link>
              <Link href="/contact?type=rfq" className="btn btn-outline-light">Request a Quote</Link>
            </div>
            <div className="hero-meta">
              <div><b>{aux}</b><span>Textile auxiliaries</span></div>
              <div><b>{categories.length - 1}</b><span>Product categories</span></div>
              <div><b>{raw}</b><span>Processing raw materials</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hv-card hv-a"><Image src="/images/loom.jpg" alt="" fill sizes="30vw" priority style={{ objectFit: "cover" }} /></div>
            <div className="hv-card hv-b"><Image src="/images/lab-tubes.jpg" alt="" fill sizes="24vw" style={{ objectFit: "cover" }} /></div>
            <div className="hv-chip"><div className="ic"><Flask /></div><div><b>Application-driven</b><span>Trials · TDS · SDS support</span></div></div>
            <div className="hv-chip two"><div className="ic"><Layers /></div><div><b>One brand. Many divisions.</b><span>Textile first, growing step by step</span></div></div>
          </div>
        </div>
      </section>

      <div className="strip" aria-hidden="true"><div className="row">{[0, 1].flatMap((k) => ["Pre-Treatment", "Dyeing Auxiliaries", "Garment & Denim Washing", "Textile Enzymes", "Softeners & Silicones", "Selected Raw Materials", "Technical Support", "Application Trials"].map((t) => (<span key={t + k}>{t}</span>)))}</div></div>

      {/* INTRO */}
      <section className="section">
        <div className="container split">
          <div className="media reveal">
            <Image src="/images/lab-beakers.jpg" alt="Laboratory glassware" fill sizes="(max-width:980px) 100vw, 600px" />
            <div className="float"><b>Engineering Solutions.</b>Building Tomorrow.</div>
          </div>
          <div className="reveal d1">
            <div className="eyebrow">About MELVORIN INDUSTRIES</div>
            <h2 style={{ fontSize: "clamp(30px,3.6vw,46px)", margin: "16px 0 20px" }}>A diversified industrial brand, built for progress.</h2>
            <p className="lead">MELVORIN INDUSTRIES is an emerging industrial brand from Bangladesh, developing and delivering chemical solutions for key industries. Our journey begins with Textile Chemicals, serving the country’s dynamic textile and garment sector.</p>
            <ul className="checks">
              {["Practical auxiliaries and selected raw materials for wet processing", "Product selection and application guidance backed by customer trials", "A long-term vision: a multi-division industrial platform, expanded in measured phases"].map((t) => (<li key={t}><Check /><span>{t}</span></li>))}
            </ul>
            <div style={{ marginTop: 34 }}><Link href="/about" className="btn btn-primary">About Us <Arrow /></Link></div>
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Business Divisions" title="One brand. Multiple divisions." text="Textile Chemicals is our initial business focus. Future divisions are proposed directions, developed as capability, validation and readiness allow." />
          <div className="grid g3">
            {divisions.map((d, i) => { const Ic = divisionIcon[d.icon]; return (
              <Link key={d.slug} href={`/divisions/${d.slug}`} className={`card div-card reveal d${(i % 3) + 1} ${d.active ? "" : "future"}`}>
                <div className="top"><div className="ico"><Ic /></div><div className="series">{d.series}</div><h3 style={{ margin: "6px 0 10px" }}>{d.name}</h3><p>{d.summary}</p></div>
                <div className="bot"><span className={`badge ${d.active ? "live" : ""}`}>{d.status}</span><span className="arrow-link">View <Arrow /></span></div>
              </Link>); })}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap" }}>
            <SecHead eyebrow="Featured Products" title="Textile chemistry, built around your process." text="A selection from our initial portfolio — pre-treatment to finishing." />
            <Link href="/products" className="btn btn-ghost reveal" style={{ marginBottom: 56 }}>View all products <Arrow /></Link>
          </div>
          <div className="grid g4">{featured.map((p, i) => (<div key={p.slug} className={`reveal d${(i % 4) + 1}`}><ProductCard p={p} /></div>))}</div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Industries We Serve" title="Supporting the textile value chain." text="Chemical solutions for interconnected textile and garment manufacturing segments." />
          <div className="grid g4">
            {industries.filter((i) => i.active).map((i, k) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className={`itile reveal d${k + 1}`}>
                <Image src={i.image!} alt="" fill sizes="(max-width:680px) 100vw, 300px" />
                <div className="in"><h3>{i.name}</h3><p>{i.blurb}</p></div>
              </Link>))}
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section className="section dark">
        <div className="container split">
          <div className="reveal">
            <div className="eyebrow">Research & Innovation</div>
            <h2 style={{ fontSize: "clamp(30px,3.6vw,46px)", margin: "16px 0 20px" }}>Application-driven product development.</h2>
            <p style={{ color: "#b6c6e4", fontSize: 18 }}>Developing practical products and improving application performance for real industry needs — from formulation concepts to customer trials.</p>
            <div className="grid g2" style={{ marginTop: 34, gap: 18 }}>
              {research.slice(0, 4).map((r) => (<div key={r.title} style={{ borderTop: "1px solid rgba(255,255,255,.16)", paddingTop: 16 }}><h4 style={{ fontSize: 17, marginBottom: 6 }}>{r.title}</h4><p style={{ color: "#9fb3d9", fontSize: 14.5 }}>{r.text}</p></div>))}
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 34, flexWrap: "wrap" }}>
              <Link href="/research-innovation" className="btn btn-cyan">Our R&D approach <Arrow /></Link>
              <Link href="/contact?type=custom" className="btn btn-outline-light">Custom solution request</Link>
            </div>
          </div>
          <div className="media reveal d1" style={{ aspectRatio: "4/4.2" }}><Image src="/images/lab-tubes.jpg" alt="Laboratory test tubes with coloured solutions" fill sizes="(max-width:980px) 100vw, 600px" /></div>
        </div>
      </section>

      {/* WHY */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Why MELVORIN" title="Commitments we build every relationship on." center />
          <div className="grid g3">
            {whyUs.map((w, i) => { const Ic = whyIcons[i]; return (<div key={w.title} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><Ic /></div><h3>{w.title}</h3><p>{w.text}</p></div>); })}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="section dark" style={{ paddingTop: 96 }}>
        <div className="container">
          <SecHead eyebrow="Growth Roadmap" title="A phased plan for sustainable growth." text="Focused beginnings. Strong capabilities. Sustainable diversification." />
          <div className="timeline">{roadmap.map((r) => (<div key={r.year} className={`tl reveal ${r.state}`}><div className="yr">{r.year}</div><h4>{r.title}</h4><p>{r.text}</p></div>))}</div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Business Enquiries" title="Tell us what your process needs." text="Quotations, samples, technical support and partnerships — choose the route that fits and our team will respond within one business day." center />
          <div className="grid g4">
            {[enquiryTypes[0], enquiryTypes[1], enquiryTypes[3], enquiryTypes[4]].map((e, i) => (
              <Link key={e.id} href={`/contact?type=${e.id}`} className={`card reveal d${i + 1}`}><h3>{e.short}</h3><p>{e.desc}</p><div style={{ marginTop: 18 }}><span className="arrow-link">Start <Arrow /></span></div></Link>))}
          </div>
          <p className="note" style={{ textAlign: "center", marginTop: 28 }}>Or write to <a href={`mailto:${company.email}`} style={{ color: "var(--blue)", fontWeight: 600 }}>{company.email}</a> · <a href={`tel:+${company.phoneRaw}`} style={{ color: "var(--blue)", fontWeight: 600 }}>{company.phone}</a></p>
        </div>
      </section>
    </>
  );
}
