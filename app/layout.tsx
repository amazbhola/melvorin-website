import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { company } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? company.url),
  title: { default: "MELVORIN INDUSTRIES — Driven by Innovation. Built for Progress.", template: "%s | MELVORIN INDUSTRIES" },
  description: "Melvorin Industries is a diversified industrial company from Bangladesh — innovative chemical products, industrial solutions and manufacturing services, beginning with textile chemicals.",
  keywords: ["textile chemicals Bangladesh", "textile auxiliaries", "denim washing enzymes", "silicone softener", "Melvorin"],
  openGraph: { title: "MELVORIN INDUSTRIES", description: company.tagline, type: "website", siteName: company.name, images: ["/images/lab-tubes.jpg"] },
  icons: { apple: "/brand/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Melvorin", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#071a3d", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
