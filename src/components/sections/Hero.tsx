"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Rocket, FolderOpen } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-midnight via-[#0d0818] to-[#120a24]" />
      <div className="absolute top-1/4 right-[8%] w-[420px] h-[420px] rounded-full bg-magic/15 blur-[100px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 left-[5%] w-[320px] h-[320px] rounded-full bg-brand/10 blur-[80px] animate-float" />

      <motion.div
        className="absolute top-[20%] right-[18%] w-20 h-20 border border-magic/20 rounded-2xl rotate-12 animate-float-delayed"
        aria-hidden
      />
      <motion.div
        className="absolute bottom-[30%] right-[30%] w-12 h-12 bg-magic/10 rounded-full animate-float"
        aria-hidden
      />
      <motion.div
        className="absolute top-[40%] left-[12%] w-16 h-16 border border-brand/20 rounded-full animate-float-delayed"
        aria-hidden
      />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#c084fc 1px, transparent 1px), linear-gradient(90deg, #c084fc 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-24">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-magic-light mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-magic-light animate-pulse" />
            Product Engineering Studio
          </div>
        </motion.div>

        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.08] max-w-5xl"
        >
          Building Exceptional Digital Products That{" "}
          <span className="text-gradient">Scale Businesses</span>
        </motion.h1>

        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 text-lg md:text-xl text-muted max-w-3xl leading-relaxed"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-magic to-magic-dark text-white font-medium rounded-2xl hover:shadow-magic transition-all hover:-translate-y-0.5"
          >
            <Rocket size={18} />
            Book a Free Consultation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#products"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-elevated/40 text-foreground font-medium rounded-2xl border border-magic/25 hover:border-magic/50 hover:shadow-glow transition-all hover:-translate-y-0.5"
          >
            <FolderOpen size={18} />
            Explore Our Products
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <ChevronDown size={24} className="text-magic/40" />
      </motion.div>
    </section>
  );
}
