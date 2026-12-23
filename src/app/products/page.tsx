import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { products, stageStyles, siteConfig } from "@/lib/constants";
import { catalog } from "@/components/home/disc-art";

export const metadata: Metadata = {
  title: "Our Products",
  description: `Explore the digital products built by ${siteConfig.name} — marketplaces, SaaS platforms, and enterprise software.`,
};

/** Same sky as the homepage's products section, fading into the cream page. */
const sky =
  "linear-gradient(180deg, #F4A98E 0%, #E9A3B8 22%, #DCC3E6 42%, #F6F1EA 70%)";

export default function ProductsPage() {
  const featured = products.filter((p) => p.featured);
  const other = products.filter((p) => !p.featured);

  return (
    <div className="relative overflow-hidden pb-24 pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[900px]" style={{ background: sky }} />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <Link href="/#products" className="btn-ghost -ml-4 mb-8 w-fit">
          <ArrowLeft size={16} />
          Back to the shelf
        </Link>

        <header className="mb-20 max-w-3xl md:mb-28">
          <p className="eyebrow">Product portfolio</p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-7xl">
            Products we&apos;ve built. <span className="text-brand-ink">End to end.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 md:text-lg">
            KIPTECH isn&apos;t just a development agency — we&apos;re active product builders. These are real
            platforms we&apos;ve engineered from idea to launch.
          </p>
        </header>

        <div className="space-y-28 md:space-y-36">
          {featured.map((product, i) => (
            <article
              key={product.slug}
              id={product.slug}
              className="grid scroll-mt-28 items-start gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className="rounded-md bg-white p-3 pb-4 shadow-polaroid lg:sticky lg:top-28">
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-cream-deep">
                  <Image
                    src={product.image}
                    alt={`${product.name} screenshot`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={i === 0}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                  <span>{catalog(i)}</span>
                  <span>{product.name}</span>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">
                  <span>
                    {String(i + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 font-sans text-[11px] normal-case tracking-normal ${stageStyles[product.stage]}`}>
                    {product.stage}
                  </span>
                  {product.country && <span>{product.country}</span>}
                </div>

                <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                  {product.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75 md:text-lg">{product.longDescription}</p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow">The problem</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{product.problem}</p>
                  </div>
                  <div>
                    <p className="eyebrow">What we built</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{product.solution}</p>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="eyebrow">Features</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-ink/80">
                        <Check size={16} className="mt-0.5 shrink-0 text-brand-ink" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <p className="eyebrow">Built with</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.technologies.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap gap-2">
                  {product.links.map((link, li) => {
                    const external = link.href.startsWith("http");
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className={
                          li === 0
                            ? "btn-ink"
                            : "inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-white"
                        }
                      >
                        {link.label}
                        <ArrowUpRight size={16} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>

        {other.length > 0 && (
          <section className="mt-32 border-t border-ink/10 pt-20">
            <p className="eyebrow">More from the studio</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {other.map((product) => (
                <div key={product.slug} className="glass-card flex gap-5 p-6">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                    <Image src={product.image} alt={product.name} fill className="object-cover object-top" sizes="96px" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">{product.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/70">{product.description}</p>
                    {product.links[0] && (
                      <a
                        href={product.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-ink underline-offset-4 hover:underline"
                      >
                        Visit <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="glass-card mt-32 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="eyebrow">Your turn</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
              Bring the idea. <span className="text-brand-ink">We&apos;ll build the road.</span>
            </h2>
          </div>
          <Link href="/#contact" className="btn-ink">
            Start a project
            <ArrowUpRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
