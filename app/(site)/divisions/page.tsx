import type { Metadata } from "next";
import { PageHero, CtaBand, SecHead, DivisionCard } from "@/components/Bits";
import { getDivisions } from "@/lib/content";
export const metadata: Metadata = { title: "Our Business", description: "Eight business divisions under one Melvorin identity: Textile Chemicals, Construction Chemicals, Water Treatment, Personal Care, Cosmetics, Industrial Chemicals, Manufacturing Solutions and Future Ventures." };
export default async function Divisions() {
  const divisions = await getDivisions();
  return (
    <>
      <PageHero eyebrow="Our Business" title="One brand. Multiple divisions." text="All current and future divisions operate under one unified Melvorin corporate identity. Textile Chemicals is our initial operational business; the other divisions are planned expansions and future ventures — not claims of currently operating business units." crumbs={[["Our Business"]]} image="/images/lab-flask.jpg" />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Business Divisions" title="A scalable multi-division corporate structure." text="Each division has its own landing page, product categories and technical content — and new divisions can be added without redesigning the website." />
          <div className="grid g3 rail">{divisions.map((d, i) => (<DivisionCard key={d.slug} d={d} i={i} cta="Open" />))}</div>
        </div>
      </section>
      <CtaBand title="Looking for a specific chemistry?" text="We develop customer-specific solutions. Share your requirement and our technical team will respond." primary={["Custom Solution Request", "/contact?type=custom"]} />
    </>
  );
}
