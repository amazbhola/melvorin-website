import Link from "next/link";
import Header, { DivLink } from "@/components/Header";
import Footer from "@/components/Footer";
import TabBar from "@/components/TabBar";
import { getContent, mergeDivisions, applyCompany } from "@/lib/content";
export default async function NF() {
  const c = await getContent(); const company = applyCompany(c.settings);
  const divs: DivLink[] = mergeDivisions(c).map((d) => ({ slug: d.slug, name: d.name, short: d.short ?? d.name, no: d.no ?? "", active: d.active }));
  return (<><Header company={company} divisions={divs} /><main><section className="section"><div className="container" style={{ textAlign: "center", maxWidth: 640 }}><div className="eyebrow" style={{ justifyContent: "center" }}>404</div><h1 style={{ fontSize: "clamp(36px,9vw,52px)", margin: "18px 0" }}>Page not found</h1><p className="lead">The page you are looking for has moved or does not exist.</p><div style={{ marginTop: 30 }}><Link href="/" className="btn btn-primary">Back to home</Link></div></div></section></main><Footer company={company} divisions={divs} /><TabBar company={company} divisions={divs} /></>);
}
