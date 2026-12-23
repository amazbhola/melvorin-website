// Tiny Upstash-Redis REST client (free tier via Vercel Marketplace). No dependencies.
// Env (any of these pairs works): KV_REST_API_URL/KV_REST_API_TOKEN or UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN
const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const dbReady = Boolean(URL_ && TOKEN);

export async function cmd<T = unknown>(...args: (string | number)[]): Promise<T | null> {
  if (!dbReady) return null;
  const r = await fetch(URL_!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Redis ${r.status}`);
  const j = (await r.json()) as { result: T; error?: string };
  if (j.error) throw new Error(j.error);
  return j.result;
}

export async function getJSON<T>(key: string): Promise<T | null> {
  const v = await cmd<string>("GET", key);
  return v ? (JSON.parse(v) as T) : null;
}
export const setJSON = (key: string, v: unknown) => cmd("SET", key, JSON.stringify(v));

// ───────── Enquiries ─────────
export type Enquiry = {
  id: string; createdAt: string; type: string; typeLabel: string;
  name: string; company: string; designation: string; country: string; email: string; phone: string;
  industry: string; product: string; volume: string; tech: string; message: string; fileName?: string;
  status: "new" | "in-progress" | "quoted" | "won" | "lost" | "closed";
  notes: { at: string; text: string }[];
};

export async function saveEnquiry(e: Enquiry) {
  await setJSON(`enq:${e.id}`, e);
  await cmd("ZADD", "enq:index", Date.parse(e.createdAt), e.id);
}
export async function listEnquiries(limit = 500): Promise<Enquiry[]> {
  const ids = (await cmd<string[]>("ZREVRANGE", "enq:index", 0, limit - 1)) ?? [];
  if (!ids.length) return [];
  const vals = (await cmd<(string | null)[]>("MGET", ...ids.map((i) => `enq:${i}`))) ?? [];
  return vals.filter(Boolean).map((v) => JSON.parse(v as string) as Enquiry);
}
export const getEnquiry = (id: string) => getJSON<Enquiry>(`enq:${id}`);
export const updateEnquiry = (e: Enquiry) => setJSON(`enq:${e.id}`, e);
export async function deleteEnquiry(id: string) { await cmd("DEL", `enq:${id}`); await cmd("ZREM", "enq:index", id); }
