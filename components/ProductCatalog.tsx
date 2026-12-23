"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Category, Product } from "@/data/site";
import { Search } from "./Icons";
import { ProductCard } from "./Bits";

export default function ProductCatalog({ products, cats }: { products: Product[]; cats: Category[] }) {
  const sp = useSearchParams();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(sp.get("category") ?? "all");
  const [kind, setKind] = useState("all");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) =>
      (cat === "all" || p.category === cat) &&
      (kind === "all" || p.kind === kind) &&
      (!s || [p.name, p.code, p.application, p.summary].some((x) => x.toLowerCase().includes(s)))
    );
  }, [q, cat, kind, products]);
  return (
    <>
      <div className="toolbar">
        <div className="field search"><Search /><input aria-label="Search products" placeholder="Search by name, code or application…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="field"><select aria-label="Business division" value="textile" onChange={() => {}}><option value="textile">Division 01 · Textile Chemicals</option></select></div>
        <div className="field"><select aria-label="Product type" value={kind} onChange={(e) => setKind(e.target.value)}><option value="all">All product types</option><option value="auxiliary">Textile Auxiliaries</option><option value="raw">Raw Materials</option></select></div>
      </div>
      <div className="chips" role="tablist" aria-label="Category">
        <button className={`tab ${cat === "all" ? "on" : ""}`} onClick={() => setCat("all")}>All ({products.length})</button>
        {cats.map((c) => (<button key={c.slug} className={`tab ${cat === c.slug ? "on" : ""}`} onClick={() => setCat(c.slug)}>{c.name} ({products.filter((p) => p.category === c.slug).length})</button>))}
      </div>
      <p className="count">{list.length} product{list.length === 1 ? "" : "s"}</p>
      {list.length ? (
        <div className="grid g3" style={{ gridTemplateColumns: undefined }}>{list.map((p) => <ProductCard key={p.slug} p={p} cats={cats} />)}</div>
      ) : (
        <div className="card"><h3>No matching products</h3><p>Try a different keyword, or <a href="/contact?type=custom" style={{ color: "var(--blue)", fontWeight: 600 }}>tell us what you need</a> — we develop customer-specific solutions.</p></div>
      )}
    </>
  );
}
