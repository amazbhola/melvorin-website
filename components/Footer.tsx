import Link from "next/link";
import Image from "next/image";
import { Company, nav } from "@/data/site";
import { Facebook, Linkedin, Mail, Phone, Pin, WhatsApp } from "./Icons";
import type { DivLink } from "./Header";

export default function Footer({ company, divisions }: { company: Company; divisions: DivLink[] }) {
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
              <p className="about">{company.tagline} A diversified industrial brand from Bangladesh — beginning with textile chemicals, built to grow across industries.</p>
              <div className="social">
                <a href={company.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
                <a href={company.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><Facebook /></a>
                <a href={company.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><WhatsApp /></a>
              </div>
            </div>
            <div>
              <h5>Company</h5>
              <ul>
                {nav.filter((n) => !["/", "/products", "/divisions", "/contact"].includes(n.href)).map((n) => (<li key={n.href}><Link href={n.href}>{n.label}</Link></li>))}
                <li><Link href="/news">News & Announcements</Link></li>
                <li><Link href="/resources">Resources</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h5>Our Business</h5>
              <ul>
                {divisions.map((d) => (<li key={d.slug}><Link href={`/divisions/${d.slug}`}>{d.short}</Link></li>))}
                <li><Link href="/products">Products & Solutions</Link></li>
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <ul className="ci">
                <li><Pin /><span>{company.address}<br /><small style={{ opacity: .7 }}>HQ: {company.headquarters}</small></span></li>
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
