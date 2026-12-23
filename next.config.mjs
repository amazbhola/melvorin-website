/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async redirects() {
    const d = { "construction-chemicals": "construction-chemicals-admixtures", "water-treatment-chemicals": "water-treatment-solutions", "industrial-solutions": "industrial-chemicals-specialty-solutions", "manufacturing-production": "manufacturing-industrial-solutions", "engineering-technical-solutions": "future-industrial-ventures" };
    return [
      { source: "/research-innovation", destination: "/research-development", permanent: true },
      { source: "/quality-sustainability", destination: "/manufacturing-quality", permanent: true },
      { source: "/our-business", destination: "/divisions", permanent: true },
      { source: "/careers", destination: "/career", permanent: true },
      ...Object.entries(d).map(([a, b]) => ({ source: `/divisions/${a}`, destination: `/divisions/${b}`, permanent: true })),
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
};
export default nextConfig;
