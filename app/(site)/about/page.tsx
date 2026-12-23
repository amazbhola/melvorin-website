import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Beaker, Bulb, Handshake, Leaf, Shield, Users, Check } from "@/components/Icons";
import { values, roadmap, philosophy, strategy, company } from "@/data/site";
import { getDivisions } from "@/lib/content";
import { DivisionCard } from "@/components/Bits";
import { chairman, team } from "@/data/team";

export const metadata: Metadata = { title: "About Melvorin", description: "Melvorin Industries — a diversified industrial company from Bangladesh. Vision, mission, values, business philosophy, corporate strategy and long-term growth." };
const vIcons = [Bulb, Shield, Handshake, Leaf, Users, Beaker];
const initials = (n: string) => n.replace(/^(Md\.|Dr\.)\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

export default async function About() {
  const divisions = await getDivisions();
  return (
    <>
      <PageHero eyebrow="About Melvorin" title="A diversified industrial company, built for progress." text="Melvorin Industries develops, manufactures and supplies innovative chemical products, industrial solutions and manufacturing services across multiple industries." crumbs={[["About Melvorin"]]} image="/images/loom.jpg" />

      <section className="section">
        <div className="container split">
          <div className="reveal prose">
            <div className="eyebrow">Company Overview</div>
            <h2 style={{ fontSize: "clamp(26px,3.2vw,40px)", margin: "16px 0 22px" }}>Beginning with textile chemicals. Planning far beyond.</h2>
            <p>Melvorin Industries was established in 2026 with a vision to develop, manufacture, supply and deliver innovative chemical products, industrial solutions and manufacturing services across multiple industries.</p>
            <p>We aim to build a strong presence in chemical manufacturing while gradually expanding into other industrial and commercial segments. Melvorin is a diversified corporate brand — not a company limited to a single product category — with the long-term objective of becoming an internationally recognized industrial group originating from Bangladesh.</p>
            <div className="kv" style={{ marginTop: 28 }}>
              <div><small>Established</small><b>{company.established}</b></div>
              <div><small>Headquarters</small><b>{company.headquarters}</b></div>
              <div><small>Business location</small><b>Mirer Bazar, Gazipur</b></div>
              <div><small>Initial focus</small><b>Textile Chemicals</b></div>
            </div>
          </div>
          <div className="media reveal d1"><Image src="/images/spools.jpg" alt="Textile spools on a spinning frame" fill sizes="(max-width:980px) 100vw, 600px" /></div>
        </div>
      </section>

      <section className="section grey">
        <div className="container">
          <div className="grid g2">
            <div className="card reveal" style={{ padding: 44 }}><div className="eyebrow">Corporate Vision</div><h3 style={{ fontSize: 24, marginTop: 16, lineHeight: 1.3 }}>To become a globally recognized industrial group delivering innovative chemical products, advanced manufacturing solutions and value-added industrial services.</h3></div>
            <div className="card reveal d1" style={{ padding: 44, background: "var(--navy-900)", color: "#fff", borderColor: "transparent" }}><div className="eyebrow" style={{ color: "var(--cyan)" }}>Mission</div>
              <ul className="checks" style={{ marginTop: 18 }}>{["Develop innovative and reliable chemical products.", "Establish strong manufacturing capabilities.", "Provide customized industrial solutions.", "Maintain international quality standards.", "Build long-term relationships with customers and business partners.", "Expand into new industrial sectors through continuous innovation."].map((m) => (<li key={m}><Check /><span style={{ color: "#d4e0f5" }}>{m}</span></li>))}</ul></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Core Values" title="The principles that shape our decisions." text="We would rather earn trust step by step than promise what we have not yet delivered." center />
          <div className="grid g3">{values.map((v, i) => { const Ic = vIcons[i]; return (<div key={v.title} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><Ic /></div><h3>{v.title}</h3><p>{v.text}</p></div>); })}</div>
        </div>
      </section>

      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Business Philosophy" title="How we think about building a company." />
          <div className="grid g4">{philosophy.map((p, i) => (<div key={p.title} className={`card reveal d${(i % 4) + 1}`}><h3 style={{ fontSize: 18 }}>{p.title}</h3><p>{p.text}</p></div>))}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Corporate Strategy" title="Establish. Strengthen. Manufacture. Diversify." text="A measured, capability-led strategy — each step validated before the next." />
          <div className="steps">{strategy.map((m, i) => (<div key={m.n} className={`step reveal d${(i % 4) + 1}`}><div className="n">{m.n}</div><h4>{m.title}</h4><p>{m.text}</p></div>))}</div>
        </div>
      </section>

      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Our Business Divisions" title="One brand. Eight divisions." text="Textile Chemicals is our initial operational business; the rest are planned expansions and future ventures." />
          <div className="grid g4 rail">{divisions.map((d, i) => (<DivisionCard key={d.slug} d={d} i={i} cta="Open" />))}</div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="Long-Term Growth Vision" title="A measured path from textile chemicals to a diversified industrial group." />
          <div className="timeline">{roadmap.map((r) => (<div key={r.year} className={`tl reveal ${r.state}`}><div className="yr">{r.year}</div><h4>{r.title}</h4><p>{r.text}</p></div>))}</div>
        </div>
      </section>

      <section className="section grey">
        <div className="container">
          <div className="quote reveal">
            <div className="eyebrow" style={{ position: "relative" }}>Message from the Chairman</div>
            <blockquote style={{ marginTop: 18 }}>{chairman.quote}</blockquote>
            <div className="chair">
              <div>{chairman.message.map((m, i) => (<p key={i}>{m}</p>))}<p style={{ color: "var(--ink)", fontWeight: 600, marginTop: 22 }}>{chairman.name}<br /><span style={{ color: "var(--blue)", fontWeight: 500, fontSize: 14 }}>{chairman.title}</span></p></div>
              <div className="avatar" style={{ marginBottom: 0, aspectRatio: "4/5" }}>{chairman.photo ? <Image src={chairman.photo} alt={chairman.name} fill sizes="220px" style={{ objectFit: "cover", objectPosition: "center 20%" }} /> : initials(chairman.name)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Management Introduction" title="The people behind MELVORIN." text="A focused leadership team combining technical, commercial and operational experience." />
          <div className="grid g3">{team.map((t, i) => (<div key={t.name} className={`person reveal d${(i % 3) + 1}`}><div className="avatar">{t.photo ? <Image src={t.photo} alt={t.name} fill sizes="360px" style={{ objectFit: "cover", objectPosition: "center 20%" }} /> : initials(t.name)}</div><h4>{t.name}</h4><div className="role">{t.role}</div><p>{t.bio}</p></div>))}</div>
        </div>
      </section>

      <CtaBand title="Partner with a brand built for the long term." text="Tell us about your process, and we will recommend the right products and arrange a trial." />
    </>
  );
}
