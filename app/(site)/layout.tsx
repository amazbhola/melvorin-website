import Header, { DivLink } from "@/components/Header";
import Footer from "@/components/Footer";
import TabBar from "@/components/TabBar";
import Reveal from "@/components/Reveal";
import Consent from "@/components/Consent";
import { getContent, mergeDivisions, applyCompany } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const c = await getContent();
  const company = applyCompany(c.settings);
  const divs: DivLink[] = mergeDivisions(c).map((d) => ({ slug: d.slug, name: d.name, short: d.short ?? d.name, no: d.no ?? "", active: d.active }));
  const ld = {
    "@context": "https://schema.org", "@type": "Organization", name: company.name, alternateName: "MELVORIN", url: company.url,
    logo: `${company.url}/brand/logo-full.png`, slogan: company.slogan, email: company.email, telephone: company.phone, foundingDate: company.established,
    address: { "@type": "PostalAddress", streetAddress: "Mirer Bazar", addressLocality: "Gazipur", addressCountry: "BD" },
    location: { "@type": "Place", name: "Headquarters", address: company.headquarters },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a href="#main" className="skip">Skip to content</a>
      <Header company={company} divisions={divs} announcement={c.settings.announcement} announcementLink={c.settings.announcementLink} />
      <main id="main">{children}</main>
      <Footer company={company} divisions={divs} />
      <TabBar company={company} divisions={divs} />
      <Reveal />
      <Consent />
    </>
  );
}
