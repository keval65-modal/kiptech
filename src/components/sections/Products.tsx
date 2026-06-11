"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { products } from "@/lib/constants";

const stageStyles: Record<string, string> = {
  Prod: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  Beta: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  Demo: "bg-magic/20 text-magic-light border border-magic/30",
};

export default function Products() {
  return (
    <section id="products" className="section-padding bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-wide uppercase">
              Our Portfolio
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Featured Products
            </h2>
            <p className="text-muted mt-4 text-lg">
              Real platforms we&apos;ve built — from marketplaces to esports and hospitality.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <FadeIn key={product.name} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="group relative magic-card rounded-3xl overflow-hidden flex flex-col"
              >
                {"image" in product && product.image && (
                  <div className="relative h-52 md:h-56 overflow-hidden bg-void">
                    <Image
                      src={product.image}
                      alt={`${product.name} website preview`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-elevated via-elevated/40 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                      <h3 className="text-2xl font-bold text-foreground drop-shadow-sm">
                        {product.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 justify-end shrink-0">
                        {"country" in product && product.country && (
                          <span className="px-2.5 py-1 text-xs font-medium rounded-lg bg-void/80 backdrop-blur-sm text-muted border border-magic/20">
                            {product.country}
                          </span>
                        )}
                        {"stage" in product && product.stage && (
                          <span
                            className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${stageStyles[product.stage] ?? "bg-void/80 text-muted"}`}
                          >
                            {product.stage}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative p-6 md:p-8 pt-5 flex flex-col flex-1">
                  <p className="text-muted leading-relaxed mb-6 flex-1">{product.description}</p>

                  {"links" in product && product.links ? (
                    <div className="flex flex-wrap gap-3">
                      {product.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-xl bg-void/60 text-foreground border border-magic/20 hover:bg-magic hover:border-magic hover:text-white transition-all"
                        >
                          {link.label}
                          <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-magic-light font-medium group/link"
                    >
                      Learn More
                      <ArrowUpRight
                        size={18}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  )}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
