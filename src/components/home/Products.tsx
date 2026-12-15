"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProducts, stageStyles } from "@/lib/constants";

const tilts = [-3, 2.5, -1.5, 3, -2.5];
const offsets = ["lg:mt-0", "lg:mt-20", "lg:-mt-6", "lg:mt-14", "lg:-mt-2"];

export default function Products() {
  return (
    <section id="products" className="relative px-6 py-24 md:px-12 lg:px-24 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end lg:max-w-[64%] lg:flex-col lg:items-start">
          <div>
            <p className="eyebrow">The road so far</p>
            <h2 className="phone-halo mt-4 max-w-3xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-7xl">
              {featuredProducts.length === 5 ? "Five" : featuredProducts.length} products.{" "}
              <span className="text-brand-ink">Built end to end.</span>
            </h2>
          </div>
          <p className="phone-scrim max-w-sm text-sm leading-relaxed text-ink/75">
            Marketplaces, hospitality platforms and an esports HQ, designed and engineered by us from idea to launch.
            It&apos;s the same road we&apos;d build for you.
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:max-w-[64%] lg:gap-x-12 lg:gap-y-6">
          {featuredProducts.map((p, i) => (
            <motion.article
              key={p.slug}
              data-product={p.slug}
              initial={{ opacity: 0, y: 60, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
              whileHover={{ rotate: 0, y: -8, transition: { duration: 0.3 } }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
              className={`group rounded-md bg-white p-3 pb-5 shadow-polaroid ${offsets[i % offsets.length]}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-cream-deep">
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                <span>No. {String(i + 1).padStart(2, "0")}</span>
                <span>{p.name}</span>
              </div>

              <div className="mt-4 px-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{p.name}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${stageStyles[p.stage]}`}>{p.stage}</span>
                  {p.country && <span className="text-xs text-ink/45">{p.country}</span>}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                  {p.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink/80 underline-offset-4 hover:text-brand-ink hover:underline"
                    >
                      {link.label}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}

          <div className="flex items-center justify-center p-6 lg:mt-16">
            <Link href="/products" className="btn-ink">
              Read the full stories
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
