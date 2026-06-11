"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import BrandName from "@/components/BrandName";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-midnight via-[#120a24] to-midnight" />
      <div className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-magic/20 blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-32 left-[5%] w-96 h-96 rounded-full bg-magic-dark/15 blur-3xl animate-float" />
      <motion.div className="absolute top-1/3 left-1/4 w-4 h-4 rounded-full bg-magic-light/40 animate-float" />
      <motion.div className="absolute top-1/2 right-1/3 w-6 h-6 rounded-2xl bg-brand/30 rotate-45 animate-float-delayed" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#c084fc 1px, transparent 1px), linear-gradient(90deg, #c084fc 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-magic-light mb-8">
            <Sparkles size={14} className="text-magic animate-shimmer" />
            Software Product Studio
          </div>
        </motion.div>

        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl"
        >
          Building Technology That{" "}
          <span className="text-gradient">Moves Businesses Forward</span>
        </motion.h1>

        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 md:mt-8 text-lg md:text-xl text-muted max-w-2xl leading-relaxed"
        >
          <BrandName height={22} className="mr-1" /> designs and develops mobile applications,
          AI-powered solutions, web platforms, marketplaces, and custom software that help
          startups and businesses launch faster and scale confidently.
        </motion.p>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-r from-magic to-magic-dark text-white font-medium rounded-2xl hover:shadow-magic transition-all hover:-translate-y-0.5"
          >
            Schedule a Consultation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#products"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-elevated/50 text-foreground font-medium rounded-2xl border border-magic/30 hover:border-magic/50 hover:shadow-glow transition-all hover:-translate-y-0.5"
          >
            View Our Work
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown size={24} className="text-magic/50" />
      </motion.div>
    </section>
  );
}
