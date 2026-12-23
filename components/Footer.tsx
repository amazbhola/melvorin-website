import Link from "next/link";
import Image from "next/image";
import { categories, company, divisions, nav } from "@/data/site";
import { Facebook, Linkedin, Mail, Phone, Pin, WhatsApp } from "./Icons";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="cols">
            <div>
              <Link href="/" className="brand">
                <Image src="/brand/logo-mark-light.png" alt="" width={90} height={52} />
                <span className="brand-text"><b>MELVORIN</b><span>INDUSTRIES</span></span>
              </Link>
              <p className="about">{company.tagline} A diversified industrial brand from Bangladesh, beginning with textile chemicals.</p>
              <div className="social">
                <a href={company.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
                <a href={company.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><Facebook /></a>
                <a href={company.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><WhatsApp /></a>
              </div>
            </div>
            <div>
              <h5>Company</h5>
              <ul>{nav.map((n) => (<li key={n.href}><Link href={n.href}>{n.label}</Link></li>))}</ul>
            </div>
            <div>
              <h5>Products & Divisions</h5>
              <ul>
                {categories.map((c) => (<li key={c.slug}><Link href={`/products?category=${c.slug}`}>{c.name}</Link></li>))}
                <li><Link href="/divisions">All Business Divisions</Link></li>
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <ul className="ci">
                <li><Pin />{company.address}</li>
                <li><Phone /><a href={`tel:+${company.phoneRaw}`}>{company.phone}</a></li>
                <li><Mail /><a href={`mailto:${company.email}`}>{company.email}</a></li>
              </ul>
            </div>
          </div>
          <div className="bottom">
            <span>© {new Date().getFullYear()} {company.name}. All rights reserved. {company.slogan}</span>
            <span className="links"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><Link href="/sitemap.xml">Sitemap</Link></span>
          </div>
        </div>
      </footer>
      <a className="wa" href={company.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsApp /></a>
    </>
  );
}
