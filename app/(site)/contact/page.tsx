import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/Bits";
import EnquiryFormLoader from "./Loader";
import { company } from "@/data/site";
import { getProducts } from "@/lib/content";
import { Clock, Mail, Phone, Pin, WhatsApp } from "@/components/Icons";
export const metadata: Metadata = { title: "Contact Us", description: "Request a quotation, sample or technical support from MELVORIN INDUSTRIES, Mirer Bazar, Gazipur, Bangladesh." };
export default async function Contact() {
  const options = (await getProducts()).map((p) => `${p.code} — ${p.name}`);
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let’s build better textile processes." text="Product enquiries · Technical information · Distribution. Choose an enquiry type — our team responds within one business day." crumbs={[["Contact Us"]]} />
      <section className="section tight">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 36, alignItems: "start" }} id="contact-grid">
          <Suspense fallback={<div className="form-wrap">Loading form…</div>}><EnquiryFormLoader options={options} /></Suspense>
          <aside className="info-card">
            <h3>Contact MELVORIN</h3>
            <ul>
              <li><span className="ii"><Pin /></span><div><small>Address</small>{company.address}</div></li>
              <li><span className="ii"><Phone /></span><div><small>Phone</small><a href={`tel:+${company.phoneRaw}`}>{company.phone}</a></div></li>
              <li><span className="ii"><Mail /></span><div><small>Email</small><a href={`mailto:${company.email}`}>{company.email}</a></div></li>
              <li><span className="ii"><WhatsApp /></span><div><small>WhatsApp</small><a href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat with our team</a></div></li>
              <li><span className="ii"><Clock /></span><div><small>Business hours</small>{company.hours}</div></li>
            </ul>
          </aside>
        </div>
        <style>{`@media(max-width:980px){#contact-grid{grid-template-columns:1fr!important}}`}</style>
      </section>
    </>
  );
}
