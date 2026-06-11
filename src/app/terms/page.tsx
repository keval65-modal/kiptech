import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-2xl mx-auto px-6 md:px-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-magic-light mb-10">
          <ArrowLeft size={16} />
          Back to home
        </Link>
        <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>
        <p className="text-muted leading-relaxed">
          Content on this website is provided for general information about {siteConfig.name}&apos;s
          product engineering services. Project terms, deliverables, and intellectual property
          arrangements are defined in individual client agreements.
        </p>
        <p className="text-muted leading-relaxed mt-4">
          Contact{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-magic-light">{siteConfig.email}</a>{" "}
          for contractual inquiries.
        </p>
      </div>
    </div>
  );
}
