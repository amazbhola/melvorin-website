import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Arrow } from "@/components/Icons";
import { industries } from "@/data/site";
export const metadata: Metadata = { title: "Industries & Applications", description: "Chemical solutions for textile & garments, denim & laundry, printing & finishing, and knit & woven processing." };
export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries & Applications" title="Supporting the textile value chain." text="Explore products according to your industrial requirement. We serve key segments of the textile and garment sector today, with further industries planned." crumbs={[["Industries"]]} image="/images/spools.jpg" />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Active Segments" title="Where we work today." />
          <div className="grid g2">{industries.filter((i) => i.active).map((i, k) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} className={`itile reveal d${(k % 2) + 1}`} style={{ minHeight: 380 }}><Image src={i.image!} alt="" fill sizes="(max-width:680px) 100vw, 600px" /><div className="in"><h3>{i.name}</h3><p>{i.detail}</p><span className="arrow-link" style={{ color: "var(--cyan)", marginTop: 14 }}>Explore <Arrow /></span></div></Link>))}</div>
        </div>
      </section>
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Planned Directions" title="Where we are heading." text="Proposed segments linked to future divisions, subject to capability development and market validation." />
          <div className="grid g3">{industries.filter((i) => !i.active).map((i) => (<div key={i.slug} className="card"><span className="badge" style={{ marginBottom: 16 }}>Future</span><h3>{i.name}</h3><p>{i.blurb}</p></div>))}</div>
        </div>
      </section>
      <CtaBand title="Tell us about your process." text="We will suggest suitable products and arrange a representative trial." />
    </>
  );
}
