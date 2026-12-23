"use client";
import { useSearchParams } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
export default function Loader({ options }: { options: string[] }) {
  const sp = useSearchParams();
  return <EnquiryForm initialType={sp.get("type") ?? "rfq"} initialProduct={sp.get("product") ?? ""} options={options} />;
}
