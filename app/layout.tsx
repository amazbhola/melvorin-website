import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { company } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? company.url),
  title: { default: "MELVORIN INDUSTRIES — Textile Chemicals & Industrial Solutions, Bangladesh", template: "%s | MELVORIN INDUSTRIES" },
  description: "MELVORIN INDUSTRIES is an emerging diversified industrial brand from Bangladesh, beginning with textile chemicals: auxiliaries, enzymes, softeners, raw materials and technical support.",
  keywords: ["textile chemicals Bangladesh", "textile auxiliaries", "denim washing enzymes", "silicone softener", "Melvorin"],
  openGraph: { title: "MELVORIN INDUSTRIES", description: company.tagline, type: "website", siteName: company.name },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#071a3d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
