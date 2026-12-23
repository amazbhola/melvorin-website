import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Arrow, Beaker, Bulb, Chart, Flask, Handshake, Wrench, Layers, Check, Shield } from "@/components/Icons";
import { research } from "@/data/site";
export const metadata: Metadata = { title: "Research & Development", description: "Chemical formulation development, laboratory research, product innovation, raw-material evaluation, application testing and process optimization at Melvorin Industries." };
const icons = [Flask, Beaker, Bulb, Layers, Chart, Shield, Handshake, Wrench];
export default function R() {
  return (
    <>
      <PageHero eyebrow="Research & Development" title="Technical excellence and continuous improvement." text="R&D is an important part of the Melvorin identity — turning formulation knowledge and application insight into practical products for real industry needs." crumbs={[["Research & Development"]]} image="/images/lab-tubes.jpg" />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Our Capabilities" title="From concept to customer trial." text="Eight focus areas that define how we develop, test and improve our products." />
          <div className="grid g4">{research.map((r, i) => { const Ic = icons[i]; return (<div key={r.title} className={`card reveal d${(i % 4) + 1}`}><div className="ico"><Ic /></div><h3 style={{ fontSize: 18 }}>{r.title}</h3><p>{r.text}</p></div>); })}</div>
        </div>
      </section>
      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="How a trial works" title="Structured, transparent and repeatable." />
          <div className="steps">{[["01", "Brief", "You share substrate, process, machine and target result."], ["02", "Recommend", "We suggest suitable products and starting guidance."], ["03", "Trial", "A representative process trial with technical follow-up."], ["04", "Improve", "Review results and refine the solution together."]].map(([n, t, d]) => (<div key={n} className="step" style={{ background: "rgba(255,255,255,.04)", borderColor: "rgba(255,255,255,.12)" }}><div className="n">{n}</div><h4>{t}</h4><p style={{ color: "#9fb3d9" }}>{d}</p></div>))}</div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="media reveal"><Image src="/images/lab-flask.jpg" alt="Laboratory glass flask" fill sizes="(max-width:980px) 100vw, 600px" /></div>
          <div className="reveal d1"><div className="eyebrow">Customized Formulation</div><h2 style={{ fontSize: "clamp(26px,3.2vw,40px)", margin: "16px 0 20px" }}>Have a specific technical requirement?</h2><p className="lead">Submit your requirement through our Custom Chemical Solution Request. Describe the substrate, the process and the result you are targeting, and our technical team will review it.</p>
            <ul className="checks"><li><Check /><span>Tailored to your substrate and process conditions</span></li><li><Check /><span>Laboratory evaluation before any customer trial</span></li></ul>
            <div style={{ marginTop: 30 }}><Link href="/contact?type=custom" className="btn btn-primary">Submit a custom request <Arrow /></Link></div></div>
        </div>
      </section>
      <CtaBand title="Let’s solve your process challenge." text="Structured review of process issues and performance — with practical follow-up." />
    </>
  );
}
