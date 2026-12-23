import Link from "next/link";
import Image from "next/image";
import { company as baseCompany, industries, research, roadmap, whyUs, enquiryTypes, manufacturingPhases, quality, globalVision } from "@/data/site";
import { applyCompany, getCategories, getContent, getDivisions, getNews, getProducts } from "@/lib/content";
import { Arrow, Beaker, Bulb, Check, Flask, Globe, Handshake, Leaf, Shield, Users, Layers, Factory } from "@/components/Icons";
import { DivisionCard, Pic, ProductCard, SecHead } from "@/components/Bits";

const featuredSlugs = ["mlv-tpt-03", "mlv-tdy-24", "mlv-tws-12", "mlv-ten-13", "mlv-tss-18", "mlv-tpt-25", "mlv-ten-01", "mlv-tss-20"];
const whyIcons = [Bulb, Beaker, Users, Shield, Handshake, Leaf];
const DEFAULT_TITLE = "Innovating Chemicals. Empowering Industries. Building the Future.";
const DEFAULT_TEXT = "Melvorin Industries is a diversified industrial company developing, manufacturing and supplying innovative chemical products, industrial solutions and manufacturing services — beginning with Textile Chemicals.";

export default async function Home() {
  const [c, products, cats, divisions, news] = await Promise.all([getContent(), getProducts(), getCategories(), getDivisions(), getNews()]);
  const s = c.settings;
  const company = applyCompany(s);
  const featured = featuredSlugs.map((x) => products.find((p) => p.slug === x)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const aux = products.filter((p) => p.kind === "auxiliary").length;
  const raw = products.filter((p) => p.kind === "raw").length;
  const title = s.heroTitle?.trim() || DEFAULT_TITLE;
  const words = title.split(/(?<=\.)\s+/);
  const lastWords = words.length > 1 ? words.pop()! : "";
  const heroImg = s.heroImage?.trim() || "/images/spools.jpg";
  return (
    <>
      {/* 01 · HERO */}
      <section className="hero">
        <div className="hero-bg"><Pic src={heroImg} sizes="100vw" priority /></div>
        <div className="container">
          <div>
            <Image src="/brand/logo-mark-light.png" alt="Melvorin Industries" width={96} height={56} className="hero-logo" priority />
            <div className="eyebrow">{company.tagline}</div>
            <h1>{words.join(" ")}{lastWords && <> <em>{lastWords}</em></>}</h1>
            <p className="lead">{s.heroText?.trim() || DEFAULT_TEXT}</p>
            <div className="actions">
              <Link href="/divisions" className="btn btn-cyan">Explore Our Business <Arrow /></Link>
              <Link href="/contact" className="btn btn-outline-light">Contact Us</Link>
            </div>
            <div className="hero-meta">
              <div><b>{divisions.length}</b><span>Business divisions</span></div>
              <div><b>{aux}</b><span>Textile auxiliaries</span></div>
              <div><b>{raw}</b><span>Processing raw materials</span></div>
              <div><b>{baseCompany.established}</b><span>Established</span></div>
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

      <div className="strip" aria-hidden="true"><div className="row">{[0, 1].flatMap((k) => ["Textile Chemicals", "Construction Chemicals", "Water Treatment", "Personal Care", "Cosmetics & Beauty", "Industrial Chemicals", "Manufacturing Solutions", "Future Ventures"].map((t) => (<span key={t + k}>{t}</span>)))}</div></div>

      {/* 02 · INTRODUCTION */}
      <section className="section">
        <div className="container split">
          <div className="media reveal">
            <Image src="/images/lab-beakers.jpg" alt="Laboratory glassware" fill sizes="(max-width:980px) 100vw, 600px" />
            <div className="float"><b>Est. {baseCompany.established}</b>{company.headquarters}</div>
          </div>
          <div className="reveal d1">
            <div className="eyebrow">Corporate Introduction</div>
            <h2 style={{ fontSize: "clamp(28px,3.6vw,46px)", margin: "16px 0 20px" }}>A diversified industrial brand, built for progress.</h2>
            <p className="lead">Melvorin Industries is designed as a diversified corporate brand — not a company limited to a single product category. Our philosophy is built on innovation, research and development, product quality, manufacturing excellence, technical expertise and long-term customer relationships.</p>
            <ul className="checks">
              {["Eight business divisions under one unified corporate identity", "Textile Chemicals as our initial operational business", "A long-term ambition: an internationally recognized industrial group from Bangladesh"].map((t) => (<li key={t}><Check /><span>{t}</span></li>))}
            </ul>
            <div style={{ marginTop: 30 }}><Link href="/about" className="btn btn-primary">About Melvorin <Arrow /></Link></div>
          </div>
        </div>
      </section>

      {/* 03 · DIVISIONS */}
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Our Business Divisions" title="One brand. Eight divisions." text="Textile Chemicals is our initial operational business. Other divisions are planned expansions and long-term ventures, introduced as capability and readiness allow." />
          <div className="grid g4 rail">{divisions.map((d, i) => (<DivisionCard key={d.slug} d={d} i={i} />))}</div>
        </div>
      </section>

      {/* 04 · FEATURED PRODUCTS */}
      <section className="section">
        <div className="container">
          <div className="head-row">
            <SecHead eyebrow="Featured Products & Solutions" title="Textile chemistry, built around your process." text="Our initial portfolio — organized by category and application, from pre-treatment to finishing." />
            <Link href="/products" className="btn btn-ghost reveal">View all products <Arrow /></Link>
          </div>
          <div className="chips">{cats.map((k) => (<Link key={k.slug} href={`/products?category=${k.slug}`} className={`tab`}>{k.name}</Link>))}</div>
          <div className="grid g4 rail">{featured.map((p, i) => (<div key={p.slug} className={`reveal d${(i % 4) + 1}`}><ProductCard p={p} cats={cats} /></div>))}</div>
        </div>
      </section>

      {/* 05 · INDUSTRIES */}
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Industries We Serve" title="Today textiles. Tomorrow, many more." text="Chemical solutions for the textile and garment value chain today, with further industries planned alongside new divisions." />
          <div className="grid g4 rail">
            {industries.filter((i) => i.active).map((i, k) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className={`itile reveal d${k + 1}`}>
                <Image src={i.image!} alt="" fill sizes="(max-width:680px) 80vw, 300px" />
                <div className="in"><h3>{i.name}</h3><p>{i.blurb}</p></div>
              </Link>))}
          </div>
          <div className="chips" style={{ marginTop: 28, marginBottom: 0 }}>
            <span className="note" style={{ alignSelf: "center", marginRight: 6 }}>Planned:</span>
            {industries.filter((i) => !i.active).map((i) => (<Link key={i.slug} href={`/industries/${i.slug}`} className="tab">{i.name}</Link>))}
          </div>
        </div>
      </section>

      {/* 06 · R&D */}
      <section className="section dark">
        <div className="container split">
          <div className="reveal">
            <div className="eyebrow">Research & Development</div>
            <h2 style={{ fontSize: "clamp(28px,3.6vw,46px)", margin: "16px 0 20px" }}>Application-driven product development.</h2>
            <p style={{ color: "#b6c6e4", fontSize: 18 }}>Product formulation development, laboratory research, product testing, quality evaluation and customized chemical solutions — driven by continuous innovation.</p>
            <div className="grid g2" style={{ marginTop: 30, gap: 18 }}>
              {research.slice(0, 4).map((r) => (<div key={r.title} style={{ borderTop: "1px solid rgba(255,255,255,.16)", paddingTop: 16 }}><h4 style={{ fontSize: 17, marginBottom: 6 }}>{r.title}</h4><p style={{ color: "#9fb3d9", fontSize: 14.5 }}>{r.text}</p></div>))}
            </div>
            <div className="btn-stack" style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <Link href="/research-development" className="btn btn-cyan">Our R&D approach <Arrow /></Link>
              <Link href="/contact?type=custom" className="btn btn-outline-light">Custom solution request</Link>
            </div>
          </div>
          <div className="media reveal d1" style={{ aspectRatio: "4/4.2" }}><Image src="/images/lab-tubes.jpg" alt="Laboratory test tubes with coloured solutions" fill sizes="(max-width:980px) 100vw, 600px" /></div>
        </div>
      </section>

      {/* 07 · MANUFACTURING & QUALITY */}
      <section className="section">
        <div className="container split rev">
          <div className="media reveal" style={{ aspectRatio: "4/3.4" }}><Image src="/images/lab-flask.jpg" alt="Laboratory flask" fill sizes="(max-width:980px) 100vw, 600px" /><div className="float"><b>Phased manufacturing plan</b>Planned, validated step by step</div></div>
          <div className="reveal d1">
            <div className="eyebrow">Manufacturing & Quality</div>
            <h2 style={{ fontSize: "clamp(28px,3.4vw,42px)", margin: "16px 0 20px" }}>Quality management and manufacturing, built in phases.</h2>
            <p className="lead">Raw-material inspection, in-process control, finished-product testing and batch consistency define how we work. Manufacturing capabilities are planned and validated in measured phases — only verified facilities and certifications are presented as existing.</p>
            <ul className="checks">{quality.slice(0, 4).map((q) => (<li key={q.title}><Check /><span><b>{q.title}</b> — {q.text}</span></li>))}</ul>
            <div style={{ marginTop: 28 }}><Link href="/manufacturing-quality" className="btn btn-primary">Manufacturing & Quality <Arrow /></Link></div>
          </div>
        </div>
        <div className="container" style={{ marginTop: 56 }}>
          <div className="steps rail-m">{manufacturingPhases.map((m, i) => (<div key={m.n} className={`step reveal d${(i % 4) + 1}`}><div className="n">{m.n}</div><h4>{m.title}</h4><p>{m.text}</p></div>))}</div>
        </div>
      </section>

      {/* 08 · WHY */}
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Why Choose Melvorin Industries" title="Commitments we build every relationship on." center />
          <div className="grid g3">
            {whyUs.map((w, i) => { const Ic = whyIcons[i]; return (<div key={w.title} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><Ic /></div><h3>{w.title}</h3><p>{w.text}</p></div>); })}
          </div>
        </div>
      </section>

      {/* 09 · GLOBAL VISION */}
      <section className="section dark gv">
        <div className="container">
          <SecHead eyebrow="Global Business Vision" title={globalVision.title} text={globalVision.text} />
          <div className="grid g3">{globalVision.points.map((p, i) => (<div key={p.title} className={`gv-card reveal d${i + 1}`}><div className="ico"><Globe /></div><h4>{p.title}</h4><p>{p.text}</p></div>))}</div>
          <div className="timeline" style={{ marginTop: 64 }}>{roadmap.map((r) => (<div key={r.year} className={`tl reveal ${r.state}`}><div className="yr">{r.year}</div><h4>{r.title}</h4><p>{r.text}</p></div>))}</div>
        </div>
      </section>

      {/* NEWS */}
      <section className="section tight">
        <div className="container">
          <div className="head-row">
            <SecHead eyebrow="News & Announcements" title="Latest from Melvorin." />
            <Link href="/news" className="btn btn-ghost reveal">All news <Arrow /></Link>
          </div>
          <div className="grid g3">{news.slice(0, 3).map((n, i) => (<Link key={n.id} href="/news" className={`card news reveal d${i + 1}`}><span className="tag">{n.category}</span><h3>{n.title}</h3><p>{n.summary}</p><small className="note">{new Date(n.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</small></Link>))}</div>
        </div>
      </section>

      {/* 10 · INQUIRY & CONTACT */}
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Business Inquiry & Contact" title="Tell us what you need." text="Business, product, distribution and partnership enquiries — choose the route that fits and our team will respond within one business day." center />
          <div className="grid g4">
            {[enquiryTypes[0], enquiryTypes[3], enquiryTypes[4], enquiryTypes[5]].map((e, i) => (
              <Link key={e.id} href={`/contact?type=${e.id}`} className={`card reveal d${i + 1}`}><h3>{e.short}</h3><p>{e.desc}</p><div style={{ marginTop: 18 }}><span className="arrow-link">Start <Arrow /></span></div></Link>))}
          </div>
          <p className="note" style={{ textAlign: "center", marginTop: 28 }}>Or write to <a href={`mailto:${company.email}`} style={{ color: "var(--blue)", fontWeight: 600 }}>{company.email}</a> · <a href={`tel:+${company.phoneRaw}`} style={{ color: "var(--blue)", fontWeight: 600 }}>{company.phone}</a></p>
        </div>
      </section>
    </>
  );
}
