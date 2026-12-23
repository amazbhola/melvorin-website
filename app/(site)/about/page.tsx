import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Beaker, Bulb, Handshake, Leaf, Shield, Users, Check } from "@/components/Icons";
import { values, roadmap, manufacturingPhases } from "@/data/site";
import { chairman, team } from "@/data/team";

export const metadata: Metadata = { title: "About Us", description: "MELVORIN INDUSTRIES — an emerging diversified industrial brand from Bangladesh, beginning with textile chemicals. Vision, mission, values and roadmap." };
const vIcons = [Bulb, Shield, Handshake, Leaf, Users, Beaker];
const initials = (n: string) => n.replace(/^(Md\.|Dr\.)\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A platform built for progress." text="MELVORIN INDUSTRIES is an emerging diversified industrial brand from Bangladesh, developing chemical solutions and industrial products for key industries." crumbs={[["About Us"]]} image="/images/loom.jpg" />

      <section className="section">
        <div className="container split">
          <div className="reveal prose">
            <div className="eyebrow">Company Overview</div>
            <h2 style={{ fontSize: "clamp(28px,3.2vw,40px)", margin: "16px 0 22px" }}>Beginning with textile chemicals. Planning far beyond.</h2>
            <p>Our journey begins with Textile Chemicals, serving the country’s dynamic textile and garment sector with practical auxiliaries, selected raw materials and technical support.</p>
            <p>With a long-term vision, MELVORIN is building a multi-division industrial platform that may expand into construction chemicals, industrial solutions, water treatment and manufacturing — always under one master brand, one logo and one standard of trust.</p>
            <div className="kv" style={{ marginTop: 28 }}>
              <div><small>Headquarters</small><b>Mirer Bazar, Gazipur</b></div>
              <div><small>Initial focus</small><b>Textile Chemicals</b></div>
              <div><small>Business model</small><b>B2B supply & technical support</b></div>
              <div><small>Brand promise</small><b>Driven by Innovation</b></div>
            </div>
          </div>
          <div className="media reveal d1"><Image src="/images/spools.jpg" alt="Textile spools on a spinning frame" fill sizes="(max-width:980px) 100vw, 600px" /></div>
        </div>
      </section>

      <section className="section grey">
        <div className="container">
          <div className="grid g2">
            <div className="card reveal" style={{ padding: 44 }}><div className="eyebrow">Our Vision</div><h3 style={{ fontSize: 26, marginTop: 16, lineHeight: 1.3 }}>To become a trusted industrial brand, recognized for innovation, quality and sustainable value creation.</h3></div>
            <div className="card reveal d1" style={{ padding: 44, background: "var(--navy-900)", color: "#fff", borderColor: "transparent" }}><div className="eyebrow" style={{ color: "var(--cyan)" }}>Our Mission</div><h3 style={{ fontSize: 26, marginTop: 16, lineHeight: 1.3 }}>To develop and deliver trusted chemical solutions and industrial products that enhance quality, productivity and responsible growth for customers and society.</h3></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Corporate Philosophy & Core Values" title="The principles that shape our decisions." text="We would rather earn trust step by step than promise what we have not yet delivered." center />
          <div className="grid g3">{values.map((v, i) => { const Ic = vIcons[i]; return (<div key={v.title} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><Ic /></div><h3>{v.title}</h3><p>{v.text}</p></div>); })}</div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="Business Development Roadmap" title="A measured path from textile chemicals to a diversified industrial group." />
          <div className="timeline">{roadmap.map((r) => (<div key={r.year} className={`tl reveal ${r.state}`}><div className="yr">{r.year}</div><h4>{r.title}</h4><p>{r.text}</p></div>))}</div>
        </div>
      </section>

      <section className="section grey">
        <div className="container">
          <div className="quote reveal">
            <div className="eyebrow" style={{ position: "relative" }}>Message from the Chairman</div>
            <blockquote style={{ marginTop: 18 }}>{chairman.quote}</blockquote>
            <div className="split" style={{ gridTemplateColumns: "1fr 220px", gap: 48, alignItems: "start" }}>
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

      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Manufacturing & R&D Capabilities" title="Building manufacturing capabilities in phases." text="A planned and phased approach to reliable production. Manufacturing infrastructure and capacity are strategic development plans, not claims of current operating capacity." />
          <div className="steps">{manufacturingPhases.map((m, i) => (<div key={m.n} className={`step reveal d${(i % 4) + 1}`}><div className="n">{m.n}</div><h4>{m.title}</h4><p>{m.text}</p></div>))}</div>
        </div>
      </section>
      <CtaBand title="Partner with a brand built for the long term." text="Tell us about your process, and we will recommend the right products and arrange a trial." />
    </>
  );
}
