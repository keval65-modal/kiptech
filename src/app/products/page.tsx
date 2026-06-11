import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { products, stageStyles, siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Products",
  description: `Explore the digital products built by ${siteConfig.name} — marketplaces, SaaS platforms, and enterprise software.`,
};

export default function ProductsPage() {
  const featured = products.filter((p) => p.featured);
  const other = products.filter((p) => !p.featured);

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-magic-light transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="max-w-3xl mb-20">
          <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
            Product Portfolio
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 tracking-tight leading-tight">
            Products We&apos;ve Built
          </h1>
          <p className="text-muted text-lg mt-6 leading-relaxed">
            KIPTECH isn&apos;t just a development agency — we&apos;re active product builders.
            These are real platforms we&apos;ve engineered from idea to launch.
          </p>
        </div>

        <div className="space-y-32">
          {featured.map((product) => (
            <article
              key={product.slug}
              id={product.slug}
              className="scroll-mt-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden magic-card border border-magic/15 sticky top-28">
                <Image
                  src={product.image}
                  alt={`${product.name} screenshot`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={product.slug === "thru"}
                />
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl" aria-hidden>{product.emoji}</span>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${stageStyles[product.stage]}`}>
                    {product.stage}
                  </span>
                  {product.country && (
                    <span className="px-3 py-1 text-xs font-medium rounded-lg bg-void/60 border border-magic/15 text-muted">
                      {product.country}
                    </span>
                  )}
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h2>
                <p className="text-muted text-lg leading-relaxed mb-8">{product.longDescription}</p>

                <div className="space-y-6 mb-8">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-magic-light mb-2">Problem Solved</h3>
                    <p className="text-muted leading-relaxed">{product.problem}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-magic-light mb-2">Our Solution</h3>
                    <p className="text-muted leading-relaxed">{product.solution}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-magic-light mb-3">Features</h3>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted">
                        <CheckCircle2 size={16} className="text-magic-light shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-magic-light mb-3">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs font-medium rounded-lg bg-void/60 border border-magic/15">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {product.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-xl bg-gradient-to-r from-magic to-magic-dark text-white hover:shadow-magic transition-all"
                    >
                      {link.label}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {other.length > 0 && (
          <div className="mt-32 pt-20 border-t border-magic/10">
            <h2 className="text-2xl md:text-3xl font-bold mb-10">More From the Studio</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {other.map((product) => (
                <div key={product.slug} className="magic-card rounded-2xl p-6 flex gap-5">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-void">
                    <Image src={product.image} alt={product.name} fill className="object-cover object-top" sizes="96px" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span aria-hidden>{product.emoji}</span>
                      <h3 className="font-semibold">{product.name}</h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed mb-3">{product.description}</p>
                    {product.links[0] && (
                      <a
                        href={product.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-magic-light hover:text-white transition-colors inline-flex items-center gap-1"
                      >
                        Visit <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
