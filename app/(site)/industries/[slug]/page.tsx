import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, ProductCard, SecHead, CtaBand } from "@/components/Bits";
import { Arrow } from "@/components/Icons";
import { industries } from "@/data/site";
import { getProducts } from "@/lib/content";
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const i = industries.find((x) => x.slug === slug); return i ? { title: i.name, description: i.blurb } : {};
}
export default async function Industry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const i = industries.find((x) => x.slug === slug); if (!i) notFound();
  const list = (await getProducts()).filter((p) => p.industries.includes(i.slug));
  return (
    <>
      <PageHero eyebrow={i.active ? "Industry" : "Planned direction"} title={i.name} text={i.detail} crumbs={[["Industries", "/industries"], [i.name]]} image={i.image} />
      <section className="section">
        <div className="container">
          {i.active ? (<><SecHead eyebrow="Relevant Products" title={`Products for ${i.name}`} text={`${list.length} products in our portfolio are suited to this segment.`} /><div className="grid g4">{list.map((p) => (<ProductCard key={p.slug} p={p} />))}</div></>)
            : (<div className="card" style={{ maxWidth: 760 }}><h3>Future direction</h3><p>{i.detail} Products will be published only once technically validated and commercially ready.</p><div style={{ marginTop: 22 }}><Link href="/contact?type=general" className="btn btn-primary btn-sm">Register interest <Arrow /></Link></div></div>)}
        </div>
      </section>
      <CtaBand title="Need help choosing?" text="Our technical team can recommend products and plan a trial for your process." />
    </>
  );
}
