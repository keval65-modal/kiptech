"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { blogPosts } from "@/lib/constants";

export default function Blog() {
  return (
    <section id="blog" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
                Insights
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
                From the Studio
              </h2>
              <p className="text-muted mt-4 text-lg">
                Perspectives on product engineering, startups, and building technology that lasts.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-magic/25 text-sm font-medium hover:bg-magic/10 transition-colors shrink-0"
            >
              Read More
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(0, 3).map((post, index) => (
            <FadeIn key={post.slug} delay={index * 0.08}>
              <Link
                href="/blog"
                className="group block magic-card rounded-2xl p-6 h-full hover:border-magic/35 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs text-muted mb-4">
                  <Calendar size={14} />
                  {post.date}
                </div>
                <h3 className="font-semibold text-lg mb-3 group-hover:text-magic-light transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{post.excerpt}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
