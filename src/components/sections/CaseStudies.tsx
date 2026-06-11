"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { caseStudies } from "@/lib/constants";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              Case Studies
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              From Problem to Product
            </h2>
            <p className="text-muted mt-4 text-lg">
              How we engineer solutions that solve real business challenges.
            </p>
          </div>
        </FadeIn>

        <div className="space-y-24 md:space-y-32">
          {caseStudies.map((study, index) => {
            const reversed = index % 2 === 1;
            return (
              <FadeIn key={study.slug}>
                <div
                  className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                    reversed ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <div className={`${reversed ? "lg:[direction:ltr]" : ""}`}>
                    <div className="relative aspect-[16/10] rounded-3xl overflow-hidden magic-card border border-magic/15">
                      <Image
                        src={study.image}
                        alt={`${study.name} screenshot`}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>

                  <div className={`${reversed ? "lg:[direction:ltr]" : ""}`}>
                    <h3 className="text-2xl md:text-3xl font-bold mb-6">{study.name}</h3>

                    <div className="space-y-5 mb-8">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-magic-light mb-2">The Problem</p>
                        <p className="text-muted leading-relaxed">{study.problem}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-magic-light mb-2">The Solution</p>
                        <p className="text-muted leading-relaxed">{study.solution}</p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <p className="text-xs font-semibold uppercase tracking-wider text-magic-light mb-3">Key Features</p>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {study.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-muted">
                            <CheckCircle2 size={16} className="text-magic-light shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium rounded-lg bg-void/60 border border-magic/15 text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/products#${study.slug}`}
                      className="inline-flex items-center gap-2 text-magic-light font-medium hover:text-white transition-colors"
                    >
                      Full product details
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
