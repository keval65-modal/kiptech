"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { testimonials } from "@/lib/constants";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-surface/30">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 tracking-tight">
              Trusted by Founders
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative magic-card rounded-3xl p-8 md:p-12 text-center">
            <Quote size={32} className="text-magic/30 mx-auto mb-6" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-8">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold">{current.author}</p>
                  <p className="text-sm text-muted mt-1">{current.role}</p>
                  <p className="text-xs text-muted/60 mt-1 italic">{current.company}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl border border-magic/20 flex items-center justify-center hover:bg-magic/20 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === index ? "bg-magic-light" : "bg-magic/25"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl border border-magic/20 flex items-center justify-center hover:bg-magic/20 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
