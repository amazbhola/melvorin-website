import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function NF() {
  return (<><Header /><main><section className="section"><div className="container" style={{ textAlign: "center", maxWidth: 640 }}><div className="eyebrow" style={{ justifyContent: "center" }}>404</div><h1 style={{ fontSize: 52, margin: "18px 0" }}>Page not found</h1><p className="lead">The page you are looking for has moved or does not exist.</p><div style={{ marginTop: 30 }}><Link href="/" className="btn btn-primary">Back to home</Link></div></div></section></main><Footer /></>);
}
