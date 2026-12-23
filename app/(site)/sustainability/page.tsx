import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Leaf, Drop, Shield, Users, Chart, Factory } from "@/components/Icons";
import { sustainability } from "@/data/site";
export const metadata: Metadata = { title: "Sustainability", description: "Melvorin Industries' commitment to responsible chemistry, safe handling, resource efficiency and cleaner manufacturing by design." };
const icons = [Leaf, Shield, Drop, Factory, Users, Chart];
export default function S() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title="Responsible growth, by design." text="Sustainability is part of how we choose, make and deliver products — from the first formulation to the planned production facilities." crumbs={[["Sustainability"]]} image="/images/water.jpg" />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Our Commitments" title="Six principles guiding responsible development." />
          <div className="grid g3">{sustainability.map((s, i) => { const Ic = icons[i]; return (<div key={s.title} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><Ic /></div><h3>{s.title}</h3><p>{s.text}</p></div>); })}</div>
        </div>
      </section>
      <section className="section grey">
        <div className="container split">
          <div className="reveal"><div className="eyebrow">Honest reporting</div><h2 style={{ fontSize: "clamp(26px,3.2vw,40px)", margin: "16px 0 20px" }}>We report what is verified.</h2><p className="lead">As a new company we are building our sustainability practices from the start. Environmental or social claims and certifications will be published only once they are achieved and verified — never before.</p></div>
          <div className="media reveal d1"><Image src="/images/yarns.jpg" alt="Colourful textile yarns" fill sizes="(max-width:980px) 100vw, 600px" /></div>
        </div>
      </section>
      <CtaBand title="Partner with us on responsible chemistry." text="Talk to our team about safer, more efficient process solutions." />
    </>
  );
}
