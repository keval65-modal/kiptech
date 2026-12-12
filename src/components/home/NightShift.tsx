"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import { buildKinds, industries, technologies, whyChoose } from "@/lib/constants";

const statement =
  "Software shouldn't come off a shelf. It should fit your business like it was made for it, because it was.";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block" aria-hidden>
      {word}
    </motion.span>
  );
}

function Ticker() {
  const items = [...buildKinds, ...industries.map((i) => i.name)];
  const row = items.map((item) => (
    <span key={item} className="flex items-center gap-8 whitespace-nowrap">
      {item}
      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
    </span>
  ));
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.03] py-5" aria-label="What we build and who for">
      <div className="flex w-max animate-marquee font-display text-2xl font-medium tracking-tight text-white/85 md:text-3xl">
        <div className="flex gap-8 pr-8">{row}</div>
        <div className="flex gap-8 pr-8" aria-hidden>
          {row}
        </div>
      </div>
    </div>
  );
}

export default function NightShift() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const words = statement.split(" ");

  return (
    <section id="night" className="relative py-24 text-white lg:py-40">
      <div className="px-6 md:px-12 lg:px-24">
        <div ref={ref} className="mx-auto max-w-5xl">
          <p className="eyebrow !text-white/50">Night shift</p>
          <p aria-label={statement} className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-[-0.03em] md:text-6xl">
            {reduce
              ? statement
              : words.map((w, i) => (
                  <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
                ))}
          </p>
        </div>

        <FadeIn className="glass-night mx-auto mt-24 max-w-5xl p-8 md:p-14">
          <p className="text-sm text-white/55">Why KIPTECH</p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-7xl">
            <span className="block">Founder&apos;s mindset.</span>
            <span className="block pl-[8%] text-[#F7C59F]">Designer&apos;s eye.</span>
            <span className="block text-right">Engineer&apos;s hands.</span>
          </h2>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-white/65">{whyChoose.description}</p>
        </FadeIn>
      </div>

      <div className="mt-20">
        <Ticker />
      </div>

      <div className="mx-auto mt-20 max-w-5xl px-6 text-center md:px-12">
        <p className="eyebrow !text-white/50">In the toolbox</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {technologies.map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/75"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
