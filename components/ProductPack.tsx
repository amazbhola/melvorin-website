// Brand-made vector pack-shots (no AI imagery). Final photography can replace these per product via `photo`.
const tones: Record<string, [string, string, string]> = {
  blue: ["#0b57c9", "#0a3d94", "#7db4ff"],
  cyan: ["#0fb4d6", "#0a82a0", "#8cecff"],
  teal: ["#0fb5ae", "#0a7d78", "#8af0e8"],
  green: ["#2fa36b", "#1f7a4d", "#9be8bf"],
  indigo: ["#5a4fd6", "#3d349e", "#b4adff"],
  slate: ["#3a5278", "#243756", "#9db3d6"],
};

export default function ProductPack({ form, tone, code, name, id }: { form: "can" | "drum" | "bag" | "bottle"; tone: string; code: string; name: string; id: string }) {
  const [c1, c2, c3] = tones[tone] ?? tones.blue;
  const g = `g${id}`, s = `s${id}`, l = `l${id}`;
  const short = name.length > 26 ? name.slice(0, 25) + "…" : name;
  const words = short.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" "), line2 = words.slice(mid).join(" ");
  const Label = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={`url(#${l})`} />
      <rect x={x} y={y} width={w} height="6" rx="3" fill={c1} />
      <path d={`M${x + 16} ${y + 34} l12 -14 l8 8 l8 -12 l-4 22 z`} fill={c1} transform={`translate(${w / 2 - 38} 0)`} opacity=".95" />
      <text x={x + w / 2} y={y + 62} textAnchor="middle" fontFamily="Sora, Inter, sans-serif" fontWeight="700" fontSize="13" letterSpacing="2" fill="#0a2a63">MELVORIN</text>
      <text x={x + w / 2} y={y + 75} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="6.5" letterSpacing="3.2" fill={c1}>INDUSTRIES</text>
      <line x1={x + 20} x2={x + w - 20} y1={y + 88} y2={y + 88} stroke="#d5dded" />
      <text x={x + w / 2} y={y + 106} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="9.2" fill="#0d1b36">{line1}</text>
      {line2 && <text x={x + w / 2} y={y + 118} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="9.2" fill="#0d1b36">{line2}</text>}
      <text x={x + w / 2} y={y + h - 9} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="8" letterSpacing="1.2" fill={c1}>{code}</text>
    </g>
  );
  const defs = (
    <defs>
      <linearGradient id={g} x1="0" x2="1"><stop offset="0" stopColor={c2} /><stop offset=".35" stopColor={c1} /><stop offset=".62" stopColor={c3} stopOpacity=".9" /><stop offset=".78" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient>
      <linearGradient id={s} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".25" /><stop offset=".3" stopColor="#fff" stopOpacity=".18" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".3" /></linearGradient>
      <linearGradient id={l} x1="0" x2="1"><stop offset="0" stopColor="#e9eef7" /><stop offset=".3" stopColor="#fff" /><stop offset=".7" stopColor="#fff" /><stop offset="1" stopColor="#e2e9f5" /></linearGradient>
    </defs>
  );

  if (form === "drum")
    return (
      <svg viewBox="0 0 240 300" role="img" aria-label={`${name} drum`}>{defs}
        <ellipse cx="120" cy="286" rx="88" ry="10" fill="#0a1f44" opacity=".2" />
        <path d="M32 52 v212 a88 14 0 0 0 176 0 v-212z" fill={`url(#${g})`} />
        <rect x="32" y="92" width="176" height="6" fill="#000" opacity=".14" /><rect x="32" y="220" width="176" height="6" fill="#000" opacity=".14" />
        <ellipse cx="120" cy="52" rx="88" ry="16" fill={c3} /><ellipse cx="120" cy="52" rx="74" ry="11" fill={c2} opacity=".55" />
        <circle cx="92" cy="50" r="7" fill="#e8eefa" stroke={c2} /><circle cx="150" cy="53" r="5" fill="#e8eefa" stroke={c2} />
        <Label x={56} y={108} w={128} h={134} />
        <path d="M32 52 v212 a88 14 0 0 0 176 0 v-212z" fill={`url(#${s})`} />
      </svg>
    );
  if (form === "bag")
    return (
      <svg viewBox="0 0 240 300" role="img" aria-label={`${name} bag`}>{defs}
        <ellipse cx="120" cy="288" rx="92" ry="9" fill="#0a1f44" opacity=".2" />
        <path d="M44 30 q76 -16 152 0 l14 246 q-90 16 -180 0z" fill={`url(#${g})`} />
        <path d="M44 30 q76 14 152 0 l-4 14 q-72 14 -144 0z" fill={c2} opacity=".6" />
        <path d="M44 30 q76 -16 152 0" stroke="#fff" strokeOpacity=".5" fill="none" />
        <Label x={60} y={80} w={120} h={150} />
        <path d="M44 30 q76 -16 152 0 l14 246 q-90 16 -180 0z" fill={`url(#${s})`} />
      </svg>
    );
  if (form === "bottle")
    return (
      <svg viewBox="0 0 240 300" role="img" aria-label={`${name} bottle`}>{defs}
        <ellipse cx="120" cy="288" rx="70" ry="8" fill="#0a1f44" opacity=".2" />
        <rect x="98" y="8" width="44" height="26" rx="6" fill={c2} /><rect x="102" y="12" width="6" height="18" fill="#fff" opacity=".3" />
        <path d="M100 34 h40 v22 q46 10 46 52 v152 q0 18 -18 18 h-96 q-18 0 -18 -18 v-152 q0 -42 46 -52z" fill={`url(#${g})`} />
        <Label x={62} y={110} w={116} h={136} />
        <path d="M100 34 h40 v22 q46 10 46 52 v152 q0 18 -18 18 h-96 q-18 0 -18 -18 v-152 q0 -42 46 -52z" fill={`url(#${s})`} />
      </svg>
    );
  // jerrycan
  return (
    <svg viewBox="0 0 240 300" role="img" aria-label={`${name} container`}>{defs}
      <ellipse cx="120" cy="288" rx="92" ry="9" fill="#0a1f44" opacity=".2" />
      <path d="M44 62 h92 l54 30 v174 q0 16 -16 16 h-130 q-16 0 -16 -16z" fill={`url(#${g})`} />
      <path d="M52 62 q0 -34 28 -34 h32 q22 0 22 20 v14 h-18 v-12 q0 -6 -6 -6 h-28 q-8 0 -8 18z" fill={c2} />
      <rect x="150" y="24" width="30" height="24" rx="5" fill={c3} stroke={c2} />
      <path d="M136 62 l54 30 h-54z" fill="#fff" opacity=".18" />
      <Label x={58} y={104} w={116} h={140} />
      <path d="M44 62 h92 l54 30 v174 q0 16 -16 16 h-130 q-16 0 -16 -16z" fill={`url(#${s})`} />
    </svg>
  );
}
