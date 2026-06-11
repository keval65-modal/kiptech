"use client";

import { motion } from "framer-motion";
import SectionAmbience from "@/components/SectionAmbience";
import FadeIn from "@/components/ui/FadeIn";
import { processSteps } from "@/lib/constants";

export default function Process() {
  return (
    <section id="process" className="section-padding relative overflow-hidden">
      <SectionAmbience variant="warm" />
      <div className="relative max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              How We Work
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Development Process
            </h2>
            <p className="text-muted mt-4 text-lg">
              A proven product engineering methodology — from discovery to growth.
            </p>
          </div>
        </FadeIn>

        <div className="hidden lg:block relative">
          <div className="absolute top-[52px] left-0 right-0 h-[2px] bg-magic/10" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="absolute top-[52px] left-0 h-[2px] bg-gradient-to-r from-magic to-magic-light origin-left"
            style={{ width: "100%" }}
          />

          <div className="grid grid-cols-7 gap-4">
            {processSteps.map((step, index) => (
              <FadeIn key={step.title} delay={index * 0.1}>
                <div className="text-center group">
                  <div className="relative mx-auto w-[104px] mb-6">
                    <div className="w-[104px] h-[104px] rounded-2xl bg-elevated border-2 border-magic/20 flex items-center justify-center group-hover:border-magic group-hover:shadow-glow transition-all">
                      <span className="text-2xl font-bold text-magic-light">{step.step}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-xs text-muted leading-relaxed px-1">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <div className="lg:hidden space-y-6">
          {processSteps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.08}>
              <div className="flex gap-5 items-start">
                <div className="flex-shrink-0 relative">
                  <div className="w-16 h-16 rounded-2xl bg-elevated border-2 border-magic/30 flex items-center justify-center shadow-glow">
                    <span className="text-lg font-bold text-magic-light">{step.step}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[2px] h-6 bg-magic/30" />
                  )}
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-lg">{step.title}</h3>
                  <p className="text-muted text-sm mt-1">{step.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
