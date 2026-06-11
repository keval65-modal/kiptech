"use client";

import FadeIn, { AnimatedCounter } from "@/components/ui/FadeIn";
import { stats } from "@/lib/constants";

export default function Stats() {
  return (
    <section className="section-padding bg-void text-foreground relative overflow-hidden border-y border-magic/10">
      <div className="absolute inset-0 bg-gradient-to-r from-magic/10 via-transparent to-brand/5" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1}>
              <div className="text-center lg:text-left">
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-magic-light mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    suffixLabel={"suffixLabel" in stat ? stat.suffixLabel : ""}
                  />
                </div>
                <p className="text-muted text-sm md:text-base">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
