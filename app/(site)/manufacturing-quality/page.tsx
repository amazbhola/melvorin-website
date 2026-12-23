import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Beaker, Check, Factory, Layers, Shield, File, Handshake } from "@/components/Icons";
import { quality, manufacturingPhases } from "@/data/site";
export const metadata: Metadata = { title: "Manufacturing & Quality", description: "Melvorin's phased manufacturing development and quality assurance: raw-material inspection, in-process control, finished-product testing, batch consistency and documentation." };
const icons = [Factory, Layers, Beaker, Check, Shield, Beaker, Check, Handshake, File];
export default function Q() {
  return (
    <>
      <PageHero eyebrow="Manufacturing & Quality" title="Reliable quality. Consistent performance." text="A dedicated approach to manufacturing development and quality management. Only verified operational facilities and certifications are presented as existing capabilities." crumbs={[["Manufacturing & Quality"]]} image="/images/lab-beakers.jpg" />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Our Approach" title="Quality built into every step." />
          <div className="grid g3">{quality.map((q, i) => { const Ic = icons[i]; return (<div key={q.title} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><Ic /></div><h3 style={{ fontSize: 18 }}>{q.title}</h3><p>{q.text}</p></div>); })}</div>
        </div>
      </section>
      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="Manufacturing Roadmap" title="Building manufacturing capability in phases." text="Manufacturing infrastructure and capacity are strategic development plans, not claims of current operating capacity." />
          <div className="steps">{manufacturingPhases.map((m, i) => (<div key={m.n} className={`step reveal d${(i % 4) + 1}`} style={{ background: "rgba(255,255,255,.04)", borderColor: "rgba(255,255,255,.12)" }}><div className="n">{m.n}</div><h4>{m.title}</h4><p style={{ color: "#9fb3d9" }}>{m.text}</p></div>))}</div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="media reveal"><Image src="/images/lab-tubes.jpg" alt="Laboratory test tubes" fill sizes="(max-width:980px) 100vw, 600px" /></div>
          <div className="reveal d1">
            <div className="eyebrow">Documentation & compliance</div>
            <h2 style={{ fontSize: "clamp(26px,3.2vw,40px)", margin: "16px 0 20px" }}>Transparent about what is verified.</h2>
            <p className="lead">Every product is supported by technical data and safety documentation. Certifications such as ISO, ZDHC, GOTS or OEKO-TEX are displayed only after the applicable certification, approval or verified compliance status is obtained. We will not claim what we have not earned.</p>
          </div>
        </div>
      </section>
      <CtaBand title="Questions about safety or compliance?" text="Our technical team can share documentation and handling guidance." primary={["Contact Technical Team", "/contact?type=technical"]} secondary={["View Resources", "/resources"]} />
    </>
  );
}
