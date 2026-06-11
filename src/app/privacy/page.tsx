import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-2xl mx-auto px-6 md:px-12 prose prose-invert">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-magic-light mb-10 no-underline">
          <ArrowLeft size={16} />
          Back to home
        </Link>
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-muted leading-relaxed">
          {siteConfig.name} respects your privacy. We collect only information you voluntarily provide
          through our contact form (name, email, company, and message) to respond to inquiries.
          We do not sell personal data to third parties.
        </p>
        <p className="text-muted leading-relaxed mt-4">
          For questions, contact us at{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-magic-light">{siteConfig.email}</a>.
        </p>
      </div>
    </div>
  );
}
