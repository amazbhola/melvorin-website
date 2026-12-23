import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Consent from "@/components/Consent";
import { company } from "@/data/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org", "@type": "Organization", name: company.name, alternateName: "MELVORIN", url: company.url,
    logo: `${company.url}/brand/logo-full.png`, slogan: company.slogan, email: company.email, telephone: company.phone,
    address: { "@type": "PostalAddress", streetAddress: "Mirer Bazar", addressLocality: "Gazipur", addressCountry: "BD" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Reveal />
      <Consent />
    </>
  );
}
