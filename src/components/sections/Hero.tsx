"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Rocket, FolderOpen } from "lucide-react";
import Parallax from "@/components/ui/Parallax";
import SectionAmbience from "@/components/SectionAmbience";
import { parallaxTransform, useParallaxMotion } from "@/hooks/useParallaxMotion";
import { siteConfig } from "@/lib/constants";

export default function Hero() {
  const offset = useParallaxMotion();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <SectionAmbience variant="cool" />

      <div
        className="absolute top-1/4 right-[8%] w-[420px] h-[420px] rounded-full bg-magic/15 blur-[100px] animate-pulse-soft"
        style={parallaxTransform(offset, 0.5)}
      />
      <div
        className="absolute bottom-1/4 left-[5%] w-[320px] h-[320px] rounded-full bg-brand/10 blur-[80px] animate-float-slow"
        style={parallaxTransform(offset, 0.7)}
      />

      <Parallax speed={0.28} className="absolute top-[18%] right-[16%]">
        <div className="w-24 h-24 border border-magic/25 rounded-3xl rotate-12 animate-drift backdrop-blur-sm bg-magic/5" />
      </Parallax>
      <Parallax speed={0.2} className="absolute bottom-[28%] right-[28%]">
        <div className="w-14 h-14 bg-magic/10 rounded-full animate-float border border-magic/20" />
      </Parallax>
      <Parallax speed={0.32} className="absolute top-[38%] left-[10%]">
        <div className="w-20 h-20 border border-brand/25 rounded-full animate-drift-slow" />
      </Parallax>
      <Parallax speed={0.24} className="absolute top-[62%] left-[22%]">
        <span className="font-mono text-magic-light/15 text-2xl animate-drift">{`</>`}</span>
      </Parallax>
      <Parallax speed={0.18} className="absolute top-[24%] left-[38%]">
        <span className="font-mono text-magic/20 text-lg animate-float-slow">const ship = true;</span>
      </Parallax>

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
