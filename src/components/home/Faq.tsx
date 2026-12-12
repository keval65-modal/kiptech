"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/constants";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-24 md:px-12 lg:px-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <p className="text-sm text-ink/60">Good to know</p>
          <h2 className="mt-3 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-6xl">
            Questions,
            <br />
            <span className="text-brand">answered.</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/65">
            Still curious? Ask us anything on WhatsApp. A real person replies, usually within 24 hours.
          </p>
        </div>

        <ul>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <li key={faq.question} className="border-t border-ink/10 last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-medium tracking-tight">{faq.question}</span>
                  <Plus
                    size={18}
                    className={`shrink-0 text-ink/60 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 text-sm leading-relaxed text-ink/65">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
