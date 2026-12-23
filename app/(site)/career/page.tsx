import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SecHead, CtaBand } from "@/components/Bits";
import { Arrow, Briefcase, Beaker, Users, Factory, Shield, Pin } from "@/components/Icons";
import { careerAreas, values } from "@/data/site";
import { getJobs } from "@/lib/content";
export const metadata: Metadata = { title: "Career", description: "Build a career with Melvorin Industries — an emerging, innovation-driven industrial company from Bangladesh." };
const icons = [Beaker, Shield, Users, Factory];
export default async function Career() {
  const jobs = await getJobs();
  return (
    <>
      <PageHero eyebrow="Career" title="Build your career with a company built for progress." text="We are building a multi-division industrial company from Bangladesh. If you value innovation, quality and long-term thinking, we would like to hear from you." crumbs={[["Career"]]} image="/images/loom.jpg" />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Open Positions" title={jobs.length ? "Current opportunities" : "No open positions listed right now."} text={jobs.length ? "Select a role to apply. Attach your CV in PDF format." : "We are always interested in capable, motivated people. Send a general application and we will keep it on file."} />
          {jobs.length > 0 && (
            <div className="jobs">{jobs.map((j) => (
              <div key={j.id} className="card job reveal">
                <div><h3>{j.title}</h3><div className="meta"><span>{j.department}</span><span><Pin className="" />{j.location}</span><span>{j.type}</span></div><p>{j.summary}</p>{j.requirements && <p style={{ marginTop: 8, whiteSpace: "pre-line", fontSize: 14.5 }}><b>Requirements</b>{"\n"}{j.requirements}</p>}</div>
                <Link href={`/contact?type=career&product=${encodeURIComponent(j.title)}`} className="btn btn-primary btn-sm">Apply <Arrow /></Link>
              </div>))}</div>
          )}
          <div style={{ marginTop: jobs.length ? 36 : 0 }}><Link href="/contact?type=career" className="btn btn-primary">Send a general application <Arrow /></Link></div>
        </div>
      </section>
      <section className="section grey">
        <div className="container">
          <SecHead eyebrow="Where you could work" title="Teams we are building." />
          <div className="grid g4">{careerAreas.map((a, i) => { const Ic = icons[i]; return (<div key={a.title} className={`card reveal d${i + 1}`}><div className="ico"><Ic /></div><h3 style={{ fontSize: 18 }}>{a.title}</h3><p>{a.text}</p></div>); })}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SecHead eyebrow="What we value" title="How we work together." center />
          <div className="grid g3">{values.map((v, i) => (<div key={v.title} className={`card reveal d${(i % 3) + 1}`}><div className="ico"><Briefcase /></div><h3>{v.title}</h3><p>{v.text}</p></div>))}</div>
        </div>
      </section>
      <CtaBand title="Ready to be part of the journey?" text="Tell us about yourself and the role you are interested in." primary={["Apply now", "/contact?type=career"]} secondary={["About Melvorin", "/about"]} />
    </>
  );
}
