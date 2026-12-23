import type { Metadata } from "next";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Beaker, Check, Leaf, Shield } from "@/components/Icons";
import { quality } from "@/data/site";
export const metadata: Metadata = { title: "Quality & Sustainability", description: "Our approach to quality control, product safety, responsible chemical handling and sustainable development." };
const icons = [Beaker, Beaker, Shield, Check, Shield, Shield, Leaf, Leaf];
export default function Q() {
  return (
    <>
      <PageHero eyebrow="Quality & Sustainability" title="Reliable quality. Consistent performance." text="Professional technical collaboration through quality checks, product documentation and application guidance." crumbs={[["Quality & Sustainability"]]} />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Our Approach" title="Quality built into every step." />
          <div className="grid g4">{quality.map((q, i) => { const Ic = icons[i]; return (<div key={q.title} className={`card reveal d${(i % 4) + 1}`}><div className="ico"><Ic /></div><h3 style={{ fontSize: 18 }}>{q.title}</h3><p>{q.text}</p></div>); })}</div>
        </div>
      </section>
      <section className="section grey">
        <div className="container">
          <div className="grid g2">
            <div className="card" style={{ padding: 44 }}><div className="eyebrow">Technical documentation</div><h3 style={{ fontSize: 24, margin: "16px 0 12px" }}>TDS, SDS and handling guidance</h3><p>Every product is supported by technical data and safety documentation, with practical handling and storage guidance for your team.</p></div>
            <div className="card" style={{ padding: 44 }}><div className="eyebrow">Certifications & compliance</div><h3 style={{ fontSize: 24, margin: "16px 0 12px" }}>Shown only when verified</h3><p>Certifications such as ISO, ZDHC, GOTS or OEKO-TEX are displayed only after the applicable certification, approval or verified compliance status is obtained. We will not claim what we have not earned.</p></div>
          </div>
        </div>
      </section>
      <CtaBand title="Questions about safety or compliance?" text="Our technical team can share documentation and handling guidance." primary={["Contact Technical Team", "/contact?type=technical"]} secondary={["View Resources", "/resources"]} />
    </>
  );
}
