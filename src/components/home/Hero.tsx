"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { featuredProducts } from "@/lib/constants";

const countries = new Set(featuredProducts.map((p) => p.country).filter(Boolean));

const stats = [
  { label: "Products we've built", value: String(featuredProducts.length).padStart(2, "0") },
  { label: "Countries they run in", value: String(countries.size).padStart(2, "0") },
  { label: "Studio", value: "Pune" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="start" className="relative flex min-h-[100svh] flex-col justify-between px-6 pb-28 pt-28 md:px-12 md:pb-10 lg:px-24">
      <div className="flex items-center justify-between">
        <span className="eyebrow">A product studio from Pune</span>
        <span className="eyebrow hidden sm:inline">Mobile · Web · AI</span>
      </div>

      <div className="max-w-6xl py-10 md:py-16">
        <h1 className="font-display text-[clamp(3rem,9vw,8.5rem)] phone-halo font-semibold leading-[0.92] tracking-[-0.045em] text-ink">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            Bring the idea.
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
          >
            We build the <span className="text-brand">road.</span>
          </motion.span>
        </h1>
      </div>

      <motion.div
        className="phone-scrim grid items-end gap-6 md:gap-10 lg:grid-cols-[1fr_auto_1fr]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="max-w-md">
          <p className="text-base leading-relaxed text-ink/75 md:text-lg">
            KIPTECH designs and builds mobile apps, SaaS platforms, marketplaces and AI tools for founders and
            growing businesses. You pick the destination. We lay every tile to get there.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Link href="#contact" className="btn-ink">
              <MessageCircle size={16} />
              Start on WhatsApp
            </Link>
            <Link href="#products" className="btn-ghost">
              See what we&apos;ve built
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="hidden flex-col items-center gap-3 lg:flex" aria-hidden>
          <span className="eyebrow">Scroll to roll</span>
          <span className="relative h-14 w-px overflow-hidden bg-ink/15">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-ink/70 animate-scroll-hint" />
          </span>
        </div>

        <dl className="w-full max-w-xs justify-self-start text-sm lg:justify-self-end">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between border-b border-ink/10 py-2">
              <dt className="text-ink/60">{s.label}</dt>
              <dd className="font-mono tabular-nums text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
