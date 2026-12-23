import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SecHead } from "@/components/Bits";
import { Arrow, Download, File } from "@/components/Icons";
import { getDocuments } from "@/lib/content";
export const metadata: Metadata = { title: "Technical Resources", description: "Product catalogues, technical data sheets, safety data sheets, application guides and company profile." };
export default async function Res() {
  const docs = await getDocuments();
  return (
    <>
      <PageHero eyebrow="Technical Resource Centre" title="Documents your technical team will use." text="Technical documents are published only after validation. Request any document below and we will send it to you." crumbs={[["Resources"]]} />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Resource Library" title="Catalogues, data sheets and guides." />
          <div className="grid g3">{docs.map((r, i) => (
            <div key={r.id} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><File /></div><span className="tag" style={{ marginBottom: 14, display: "inline-block" }}>{r.type}</span><h3>{r.title}</h3><p>{r.desc}</p>
              <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span className="badge">{r.url && r.access === "public" ? (r.version ? `v${r.version}` : "Available") + (r.revised ? ` · ${r.revised}` : "") : "On request"}</span>
                {r.url && r.access === "public" ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="arrow-link"><Download className="" /> Download</a> : <Link href={`/contact?type=technical&product=${encodeURIComponent(r.title)}`} className="arrow-link">Request <Arrow /></Link>}
              </div></div>))}</div>
        </div>
      </section>
    </>
  );
}
