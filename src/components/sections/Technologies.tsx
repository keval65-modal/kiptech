"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import { technologies } from "@/lib/constants";

export default function Technologies() {
  return (
    <section id="technologies" className="section-padding bg-void text-foreground overflow-hidden border-y border-magic/10 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-magic/10 via-transparent to-transparent pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-wide uppercase">
              Tech Stack
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Technologies
            </h2>
            <p className="text-muted mt-4 text-lg">
              Modern tools and frameworks we use to build robust, scalable products.
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-wrap justify-center gap-4">
          {technologies.map((tech, index) => (
            <FadeIn key={tech} delay={index * 0.05}>
              <motion.div
                whileHover={{ scale: 1.08, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="px-6 py-3 glass rounded-2xl text-sm font-medium text-foreground/90 hover:text-magic-light hover:border-magic/50 transition-colors cursor-default"
              >
                {tech}
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
