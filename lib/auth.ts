import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const NAME = "mlv_admin";
const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";
const sign = (exp: string) => createHmac("sha256", secret()).update(exp).digest("hex");

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

export function checkPassword(pw: string) {
  const a = Buffer.from(pw), b = Buffer.from(process.env.ADMIN_PASSWORD ?? "");
  return a.length === b.length && b.length > 0 && timingSafeEqual(a, b);
}
export async function startSession() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  (await cookies()).set(NAME, `${exp}.${sign(exp)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/admin", maxAge: 60 * 60 * 12 });
}
export async function endSession() { (await cookies()).delete({ name: NAME, path: "/admin" }); }
export async function isAdmin() {
  if (!adminConfigured()) return false;
  const v = (await cookies()).get(NAME)?.value; if (!v) return false;
  const [exp, sig] = v.split("."); if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp); return sig.length === good.length && timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}
export async function requireAdmin() { if (!(await isAdmin())) redirect("/admin/login"); }
