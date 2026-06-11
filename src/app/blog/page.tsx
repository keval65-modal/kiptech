import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { blogPosts, siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blog",
  description: `Insights on product engineering, startups, and technology from ${siteConfig.name}.`,
};

export default function BlogPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-magic-light transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
          Insights
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight mb-4">From the Studio</h1>
        <p className="text-muted text-lg mb-14 leading-relaxed">
          Articles on product engineering, AI, startups, and building technology that scales.
        </p>

        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="magic-card rounded-2xl p-6 md:p-8 hover:border-magic/35 transition-colors"
            >
              <div className="flex items-center gap-2 text-xs text-muted mb-3">
                <Calendar size={14} />
                {post.date}
              </div>
              <h2 className="text-xl font-semibold mb-3">{post.title}</h2>
              <p className="text-muted text-sm leading-relaxed">{post.excerpt}</p>
            </article>
          ))}
        </div>

        <p className="text-center text-muted text-sm mt-12">
          New articles coming soon.{" "}
          <Link href="/#contact" className="text-magic-light hover:text-white transition-colors">
            Get in touch
          </Link>{" "}
          to suggest a topic.
        </p>
      </div>
    </div>
  );
}
