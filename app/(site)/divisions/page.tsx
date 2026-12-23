import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CtaBand, SecHead } from "@/components/Bits";
import { Arrow, divisionIcon } from "@/components/Icons";
import { getDivisions } from "@/lib/content";
export const metadata: Metadata = { title: "Business Divisions", description: "One master brand, multiple divisions. Textile Chemicals is MELVORIN's initial business focus; construction, industrial, water treatment and manufacturing are planned directions." };
export default async function Divisions() {
  const divisions = await getDivisions();
  return (
    <>
      <PageHero eyebrow="Business Divisions" title="One brand. Multiple divisions." text="All current and future divisions operate under one MELVORIN master brand and one common logo. Future divisions are strategic plans, not claims of currently operating business units." crumbs={[["Business Divisions"]]} image="/images/lab-flask.jpg" />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Our Structure" title="A scalable multi-division platform." />
          <div className="grid g3">{divisions.map((d, i) => { const Ic = divisionIcon[d.icon]; return (
            <Link key={d.slug} href={`/divisions/${d.slug}`} className={`card div-card reveal d${(i % 3) + 1} ${d.active ? "" : "future"}`}>
              <div className="top"><div className="ico"><Ic /></div><div className="series">{d.series}</div><h3 style={{ margin: "6px 0 10px" }}>{d.name}</h3><p>{d.summary}</p></div>
              <div className="bot"><span className={`badge ${d.active ? "live" : ""}`}>{d.status}</span><span className="arrow-link">Open <Arrow /></span></div>
            </Link>); })}</div>
        </div>
      </section>
      <CtaBand title="Looking for a specific chemistry?" text="We develop customer-specific solutions. Share your requirement and our technical team will respond." primary={["Custom Solution Request", "/contact?type=custom"]} />
    </>
  );
}
