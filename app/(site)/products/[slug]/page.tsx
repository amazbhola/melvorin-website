import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, ProductCard, SecHead } from "@/components/Bits";
import ProductPack from "@/components/ProductPack";
import { Arrow, Check, Download, Mail } from "@/components/Icons";
import { industries, products as baseProducts } from "@/data/site";
import { getCategories, getDivisions, getProducts } from "@/lib/content";

export const generateStaticParams = () => baseProducts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = (await getProducts()).find((x) => x.slug === slug); return p ? { title: `${p.name} (${p.code})`, description: p.summary } : {};
}
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const products = await getProducts();
  const p = products.find((x) => x.slug === slug); if (!p) notFound();
  const cats = await getCategories();
  const cat = cats.find((c) => c.slug === p.category) ?? { slug: p.category, name: p.category, tone: "slate" as const, prefix: "", blurb: "", division: "textile-chemicals" };
  const div = (await getDivisions()).find((d) => d.slug === (cat.division ?? "textile-chemicals"));
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const fill = related.length < 4 ? [...related, ...products.filter((x) => x.category !== p.category && x.kind === p.kind).slice(0, 4 - related.length)] : related;
  const q = `/contact?product=${encodeURIComponent(`${p.code} — ${p.name}`)}`;
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.code, description: p.summary, brand: { "@type": "Brand", name: "MELVORIN" }, category: cat.name };
  const pending = <em>Provided in the product TDS</em>;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={cat.name} title={p.name} crumbs={[["Products", "/products"], [p.code]]} />
      <section className="section tight">
        <div className="container pd">
          <div className="pd-pic"><span className={`tag ${cat.tone} pill`}>{p.code}</span>{p.imageUrl ? <img src={p.imageUrl} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ProductPack form={p.form} tone={cat.tone} code={p.code} name={p.name} id={`d${p.slug}`} />}</div>
          <div>
            <span className="code">{p.code}</span>
            <p className="lead" style={{ margin: "10px 0 0" }}>{p.summary}</p>
            <div className="btn-row">
              <Link href={`${q}&type=rfq`} className="btn btn-primary">Request a Quote <Arrow /></Link>
              <Link href={`${q}&type=sample`} className="btn btn-ghost">Request a Sample</Link>
              <Link href={`${q}&type=technical`} className="btn btn-ghost">Technical Support</Link>
            </div>
            <table className="spec"><tbody>
              <tr><th>Product code</th><td>{p.code}</td></tr>
              <tr><th>Business division</th><td>{div ? `${div.name} (Division ${div.no})` : "Textile Chemicals (Division 01)"}</td></tr>
              <tr><th>Category</th><td>{cat.name}</td></tr>
              <tr><th>Typical application</th><td>{p.application}</td></tr>
              <tr><th>Suitable industries</th><td>{p.industries.map((s) => industries.find((i) => i.slug === s)?.name).filter(Boolean).join(", ")}</td></tr>
              <tr><th>Technical specifications</th><td>{p.specs ? <span style={{ whiteSpace: "pre-line" }}>{p.specs}</span> : pending}</td></tr>
              <tr><th>Recommended dosage</th><td>{p.dosage ? p.dosage : p.kind === "raw" ? <em>Depends on process — contact technical team</em> : <em>Depends on fabric type & process — confirm by trial</em>}</td></tr>
              <tr><th>Packaging</th><td>{p.packaging ?? <em>On request</em>}</td></tr>
              <tr><th>Storage & shelf life</th><td>{p.storage || p.shelfLife ? [p.storage, p.shelfLife && `Shelf life: ${p.shelfLife}`].filter(Boolean).join(" · ") : pending}</td></tr>
              <tr><th>Availability</th><td><span className="badge live">{p.availability || "Available on enquiry"}</span></td></tr>
            </tbody></table>
            <h2>Key features</h2>
            <ul className="checks" style={{ marginTop: 10 }}>{p.features.map((f) => (<li key={f}><Check /><span>{f}</span></li>))}</ul>
            <h2>Documents</h2>
            <div className="btn-row" style={{ marginTop: 10 }}>
              {p.tdsUrl ? <a href={p.tdsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Download className="" /> Download TDS</a> : <Link href={`${q}&type=technical`} className="btn btn-ghost btn-sm"><Download className="" /> Request TDS</Link>}
              {p.sdsUrl ? <a href={p.sdsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Download className="" /> Download SDS</a> : <Link href={`${q}&type=technical`} className="btn btn-ghost btn-sm"><Mail className="" /> Request SDS</Link>}
            </div>
            <div className="notice" style={{ marginTop: 26 }}>Product selection and dosage depend on fabric type and process conditions. Refer to the relevant TDS and SDS for specifications, recommended use and safe handling. Confirm suitability by a representative process trial.</div>
          </div>
        </div>
      </section>
      <section className="section grey"><div className="container"><SecHead eyebrow="Related Products" title="You may also need" /><div className="grid g4">{fill.map((r) => (<ProductCard key={r.slug} p={r} cats={cats} />))}</div></div></section>
    </>
  );
}
