import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero, CtaBand } from "@/components/Bits";
import ProductCatalog from "@/components/ProductCatalog";
import { getCategories, getProducts } from "@/lib/content";
export const metadata: Metadata = { title: "Products", description: "22 textile auxiliaries — pre-treatment, dyeing, washing, enzymes, softeners — plus 10 selected textile raw materials from MELVORIN INDUSTRIES." };
export default async function Products() {
  const [products, cats] = await Promise.all([getProducts(), getCategories()]);
  return (
    <>
      <PageHero eyebrow="Products & Solutions" title="Find the right product for your process." text="A focused range for textile wet processing, dyeing, garment washing, denim laundries and textile chemical distribution." crumbs={[["Products & Solutions"]]} image="/images/lab-tubes.jpg" />
      <section className="section tight"><div className="container"><Suspense fallback={null}><ProductCatalog products={products} cats={cats} /></Suspense>
        <div className="notice" style={{ marginTop: 48 }}>Product selection and dosage depend on fabric type and process conditions. For specifications, recommended use and safe handling, refer to the relevant product TDS and SDS. Confirm suitability by a representative process trial.</div></div></section>
      <CtaBand title="Can’t find what you need?" text="Describe your process and target result — we will recommend a product or develop a customer-specific solution." primary={["Custom Solution Request", "/contact?type=custom"]} />
    </>
  );
}
