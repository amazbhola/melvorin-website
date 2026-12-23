import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/Bits";
import { getNews } from "@/lib/content";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
export const metadata: Metadata = { title: "News & Announcements", description: "Company news and announcements from Melvorin Industries." };
export default async function News() {
  const news = await getNews();
  return (
    <>
      <PageHero eyebrow="News & Announcements" title="Latest from Melvorin Industries." text="Company updates, product announcements and milestones." crumbs={[["News"]]} />
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          {news.length === 0 && <div className="card"><p>No announcements yet. Please check back soon.</p></div>}
          <div className="newslist">
            {news.map((n) => (
              <article key={n.id} className="card reveal">
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12, flexWrap: "wrap" }}><span className="tag">{n.category}</span><small className="note">{new Date(n.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</small></div>
                <h3 style={{ fontSize: 22 }}>{n.title}</h3>
                <p style={{ marginTop: 8 }}>{n.summary}</p>
                {n.link && <div style={{ marginTop: 14 }}><Link href={n.link} className="arrow-link">Read more <Arrow /></Link></div>}
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Want updates from Melvorin?" text="Contact our team to be added to our business updates." />
    </>
  );
}
