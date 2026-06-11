"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { featuredProducts, stageStyles } from "@/lib/constants";

export default function Products() {
  return (
    <section id="products" className="section-padding bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
                Portfolio
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
                Products We&apos;ve Built
              </h2>
              <p className="text-muted mt-4 text-lg leading-relaxed">
                Real platforms engineered in-house — proof that we build products that ship, scale, and succeed.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-magic-light font-medium hover:text-white transition-colors shrink-0"
            >
              View all products
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProducts.map((product, index) => (
            <FadeIn key={product.slug} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="group relative magic-card rounded-3xl overflow-hidden flex flex-col h-full"
              >
                <div className="relative h-56 md:h-60 overflow-hidden bg-void">
                  <Image
                    src={product.image}
                    alt={`${product.name} product screenshot`}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-elevated via-elevated/30 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="text-2xl" aria-hidden>{product.emoji}</span>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg backdrop-blur-sm ${stageStyles[product.stage]}`}>
                      {product.stage}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                  <p className="text-muted leading-relaxed mb-6 flex-1">{product.description}</p>
                  <Link
                    href={`/products#${product.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-xl bg-void/60 border border-magic/20 hover:bg-magic hover:border-magic hover:text-white transition-all w-fit"
                  >
                    View Case Study
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
