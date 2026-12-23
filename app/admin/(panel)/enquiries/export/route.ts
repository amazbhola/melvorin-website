import { isAdmin } from "@/lib/auth";
import { listEnquiries } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET() {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const list = await listEnquiries(5000);
  const cols = ["id", "createdAt", "typeLabel", "status", "name", "company", "designation", "country", "email", "phone", "industry", "product", "volume", "tech", "message"] as const;
  const q = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...list.map((e) => cols.map((c) => q(e[c])).join(","))].join("\n");
  return new Response("\uFEFF" + csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="melvorin-enquiries-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
