import Link from "next/link";
import Image from "next/image";
import { requireAdmin, adminConfigured } from "@/lib/auth";
import { dbReady } from "@/lib/db";
import { logout } from "../actions";

export const dynamic = "force-dynamic";
export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="adm">
      <aside>
        <div className="logo"><Image src="/brand/logo-mark-light.png" alt="" width={60} height={34} />MELVORIN</div>
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/enquiries">Enquiries</Link>
        <Link href="/admin/products">Products</Link>
        <Link href="/admin/divisions">Divisions</Link>
        <Link href="/admin/site">Site content</Link>
        <Link href="/admin/news">News</Link>
        <Link href="/admin/careers">Careers</Link>
        <Link href="/admin/documents">Documents (TDS/SDS)</Link>
        <div className="sp" />
        <Link href="/" target="_blank">View website ↗</Link>
        <form action={logout}><button style={{ width: "100%" }}>Sign out</button></form>
      </aside>
      <main>
        {!adminConfigured() && <div className="warn">ADMIN_PASSWORD is not set.</div>}
        {!dbReady && <div className="warn"><b>Database not connected.</b> Enquiries cannot be stored and content edits will not persist. Connect a free Upstash Redis database in Vercel → Storage, then redeploy.</div>}
        {children}
      </main>
    </div>
  );
}
