"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import { technologies } from "@/lib/constants";

export default function Technologies() {
  return (
    <section id="technologies" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              Tech Stack
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Technology Stack
            </h2>
            <p className="text-muted mt-4 text-lg">
              Modern, battle-tested tools we use to build robust, scalable products.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {technologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.06, y: -2 }}
                className="px-5 py-2.5 rounded-2xl text-sm font-medium bg-elevated/50 border border-magic/15 text-foreground/90 hover:border-magic/40 hover:bg-elevated hover:shadow-glow transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
