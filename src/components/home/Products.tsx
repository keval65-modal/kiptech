"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { featuredProducts, stageStyles, type Product } from "@/lib/constants";
import { smoothScroll } from "@/components/road/SmoothScroll";
import { canUse3D, catalog, coverFocus } from "./disc-art";
import type { Picker } from "./DiscScene";

// Real 3D cases load after the page; the CSS cases show until then and on devices that can't run WebGL well.
const ShelfCanvas = dynamic(
  () => import("./DiscScene").then((m) => m.ShelfCanvas),
  { ssr: false },
);
const OpenCaseCanvas = dynamic(
  () => import("./DiscScene").then((m) => m.OpenCaseCanvas),
  { ssr: false },
);

/* ---------- The pieces of a CD ---------- */

function Disc({
  product,
  spinning = false,
}: {
  product: Product;
  spinning?: boolean;
}) {
  return (
    <div className={`cd-disc ${spinning ? "cd-disc-spin" : ""}`} aria-hidden>
      <div className="cd-disc-art">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="360px"
          className="object-cover"
        />
      </div>
      <div className="cd-disc-sheen" />
      <div className="cd-disc-hub" />
    </div>
  );
}

function Cover({ product, index }: { product: Product; index: number }) {
  return (
    <div className="cd-cover">
      <Image
        src={product.image}
        alt=""
        fill
        sizes="(max-width: 640px) 70vw, 340px"
        className="object-cover"
        style={{ objectPosition: coverFocus[product.slug] ?? "50% 30%" }}
      />
      <div className="cd-cover-label">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/70">
          <span>{catalog(index)}</span>
          <span>KIPTECH</span>
        </div>
        <p className="mt-1 font-display text-[clamp(1.1rem,5vw,1.6rem)] font-semibold leading-none tracking-tight text-white">
          {product.name}
        </p>
      </div>
      <div className="cd-hinge" />
      <div className="cd-gloss" />
    </div>
  );
}

/** Inside of the lid: the product's features as a tracklist. */
function LinerNotes({ product, index }: { product: Product; index: number }) {
  return (
    <div className="cd-liner">
      <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em] text-ink/50 sm:text-[9px]">
        <span>Liner notes</span>
        <span>{catalog(index)}</span>
      </div>
      <p className="mt-2 font-display text-sm font-semibold leading-tight sm:text-lg">
        {product.name}
      </p>
      <ol className="mt-2 space-y-1 sm:mt-3 sm:space-y-1.5">
        {product.features.map((f, i) => (
          <li
            key={f}
            className="flex gap-2 text-[9px] leading-snug text-ink/75 sm:text-xs"
          >
            <span className="font-mono text-ink/40">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ol>
      <p className="absolute bottom-2 left-3 right-3 font-mono text-[7px] uppercase tracking-[0.2em] text-ink/40 sm:bottom-3 sm:text-[8px]">
        {product.technologies.join(" · ")}
      </p>
    </div>
  );
}

/* ---------- The open case and its case study ---------- */

function CaseStudy({
  index,
  gl,
  onClose,
  onStep,
}: {
  index: number;
  gl: boolean;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const product = featuredProducts[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // Close the lid, swap the disc, open it again when moving between products.
  useEffect(() => {
    setOpen(false);
    const t = window.setTimeout(() => setOpen(true), 120);
    return () => window.clearTimeout(t);
  }, [index]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cd-case-title"
      className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-ink/80 backdrop-blur-xl"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-4 sm:px-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(featuredProducts.length).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onStep(-1)}
            className="cd-round-btn"
            aria-label="Previous project"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            className="cd-round-btn"
            aria-label="Next project"
          >
            <ArrowRight size={16} />
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="cd-round-btn"
            aria-label="Close case study"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div
        className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* The opened case: lid swings left to show the liner notes, the disc spins in the tray. */}
        <div className="flex justify-center py-4 lg:py-10">
          {gl ? (
            <OpenCaseCanvas product={product} index={index} open={open} />
          ) : (
            <div className="cd-stage" data-open={open}>
              <div className="cd-open">
                <div className="cd-tray">
                  <Disc product={product} spinning={open} />
                </div>
                <div className="cd-lid">
                  <div className="cd-lid-front">
                    <Cover product={product} index={index} />
                  </div>
                  <div className="cd-lid-back">
                    <LinerNotes product={product} index={index} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <motion.div
          key={product.slug}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="rounded-3xl bg-cream p-6 text-ink shadow-card sm:p-8"
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
            <span>{catalog(index)}</span>
            <span
              className={`rounded-full px-2 py-0.5 font-sans text-[10px] normal-case tracking-normal ${stageStyles[product.stage]}`}
            >
              {product.stage}
            </span>
            {product.country && <span>{product.country}</span>}
          </div>
          <h3
            id="cd-case-title"
            className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl"
          >
            {product.name}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-ink/75 sm:text-base">
            {product.longDescription}
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="eyebrow">The problem</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {product.problem}
              </p>
            </div>
            <div>
              <p className="eyebrow">What we built</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {product.solution}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="eyebrow">Built with</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.technologies.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {product.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ink"
              >
                {link.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
            <Link
              href={`/products#${product.slug}`}
              className="btn-ghost underline-offset-4 hover:underline"
            >
              Full case study
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ---------- The shelf ---------- */

export default function Products() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });
  const hovered = useRef<number | null>(null);
  const picker = useRef<Picker | null>(null);
  const [gl, setGl] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setMounted(true);
    setGl(canUse3D());
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Tilt each case by its distance from the middle, so the row reads as a wave.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = scroller.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      let best = 0;
      let bestDist = Infinity;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = (r.left + r.width / 2 - mid) / r.width;
        if (Math.abs(d) < bestDist) {
          bestDist = Math.abs(d);
          best = i;
        }
        const c = Math.max(-1.6, Math.min(1.6, d));
        const a = Math.min(Math.abs(d), 2);
        const inner = el.firstElementChild as HTMLElement | null;
        if (inner && !reduce) {
          inner.style.transform = `translateZ(${-a * 70}px) translateY(${a * 14}px) rotateY(${c * -24}deg) rotateZ(${c * 2}deg)`;
        }
        el.style.opacity = String(1 - Math.min(a, 2.2) * 0.22);
      });
      setActive(best);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback((i: number) => {
    const scroller = scrollerRef.current;
    const el = itemRefs.current[i];
    if (!scroller || !el) return;
    const target =
      el.offsetLeft + el.offsetWidth / 2 - scroller.clientWidth / 2;
    scroller.scrollTo({ left: target, behavior: "smooth" });
  }, []);

  // Freeze the page behind the open case.
  useEffect(() => {
    if (openIndex === null) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    smoothScroll.lenis?.stop();
    return () => {
      html.style.overflow = prev;
      smoothScroll.lenis?.start();
    };
  }, [openIndex]);

  const closeCase = useCallback(() => {
    setOpenIndex((i) => {
      if (i !== null) {
        goTo(i);
        window.setTimeout(
          () => itemRefs.current[i]?.focus({ preventScroll: true }),
          50,
        );
      }
      return null;
    });
  }, [goTo]);

  const stepCase = useCallback((dir: 1 | -1) => {
    setOpenIndex((i) =>
      i === null
        ? i
        : (i + dir + featuredProducts.length) % featuredProducts.length,
    );
  }, []);

  // Mouse users can drag the shelf; touch and trackpads scroll it natively.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !scrollerRef.current) return;
    drag.current = {
      down: true,
      moved: false,
      x: e.clientX,
      left: scrollerRef.current.scrollLeft,
    };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = scrollerRef.current;
    // In 3D the cases don't sit under their slots, so ask the scene what's under the pointer.
    if (e.pointerType === "mouse" && picker.current && !drag.current.down)
      hovered.current = picker.current(e.clientX, e.clientY);
    if (!drag.current.down || !s) return;
    const dx = e.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(dx) > 6) {
      drag.current.moved = true;
      s.dataset.dragging = "true";
    }
    if (drag.current.moved) s.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    const s = scrollerRef.current;
    if (!drag.current.down) return;
    drag.current.down = false;
    if (s && drag.current.moved) {
      delete s.dataset.dragging;
      goTo(active);
    }
  };

  const current = featuredProducts[active];

  return (
    <section id="products" className="relative py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The road so far</p>
            <h2 className="phone-halo mt-4 max-w-3xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-7xl">
              {featuredProducts.length === 5 ? "Five" : featuredProducts.length}{" "}
              products.{" "}
              <span className="text-brand-ink">Built end to end.</span>
            </h2>
          </div>
          <p className="phone-scrim max-w-sm text-sm leading-relaxed text-ink/75">
            Marketplaces, hospitality platforms and an esports HQ, designed and
            engineered by us from idea to launch. Pull one off the shelf to open
            it up.
          </p>
        </div>
      </div>

      <div className="relative mt-12 lg:mt-16">
        {gl && (
          <ShelfCanvas
            products={featuredProducts}
            items={itemRefs}
            scroller={scrollerRef}
            picker={picker}
            hovered={hovered}
            active={active}
            reduce={reduce}
          />
        )}
        <div
          ref={scrollerRef}
          className="cd-shelf relative"
          data-gl={gl ? "on" : undefined}
          data-lenis-prevent-horizontal
          aria-label="Projects"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={() => {
            hovered.current = null;
            endDrag();
          }}
          onPointerCancel={endDrag}
        >
          {featuredProducts.map((p, i) => (
            <button
              key={p.slug}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              data-product={p.slug}
              className="cd-item group"
              aria-label={`Open the ${p.name} case study`}
              aria-current={i === active ? "true" : undefined}
              onClick={(e) => {
                if (drag.current.moved) {
                  e.preventDefault();
                  drag.current.moved = false;
                  return;
                }
                // Open the case under the pointer (the 3D cases follow their slots,
                // so this is normally the same slot); keyboard opens this slot.
                let target = i;
                if (gl && e.detail > 0 && picker.current) {
                  const hit = picker.current(e.clientX, e.clientY);
                  if (hit === null) return;
                  target = hit;
                }
                if (target !== active) goTo(target);
                setOpenIndex(target);
              }}
            >
              <div className="cd-case">
                <div className="cd-peek">
                  <Disc product={p} />
                </div>
                <div className="cd-spine">
                  <span>{p.name}</span>
                  <span>{catalog(i)}</span>
                </div>
                <Cover product={p} index={i} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Index strip, like the timeline under a record shelf. */}
      <div className="mx-auto mt-6 max-w-7xl px-6 md:px-12 lg:px-24">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, active - 1))}
            className="cd-round-btn cd-round-btn-light"
            aria-label="Previous project"
            disabled={active === 0}
          >
            <ArrowLeft size={16} />
          </button>
          <div className="flex flex-1 gap-1.5 sm:gap-2">
            {featuredProducts.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => goTo(i)}
                className="group flex-1 py-3 text-left"
                aria-label={`Show ${p.name}`}
              >
                <span
                  className={`block h-[3px] rounded-full transition-colors ${i === active ? "bg-ink" : "bg-ink/15 group-hover:bg-ink/35"}`}
                />
                <span
                  className={`mt-2 hidden truncate font-mono text-[10px] uppercase tracking-[0.16em] sm:block ${i === active ? "text-ink" : "text-ink/45"}`}
                >
                  {p.name}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              goTo(Math.min(featuredProducts.length - 1, active + 1))
            }
            className="cd-round-btn cd-round-btn-light"
            aria-label="Next project"
            disabled={active === featuredProducts.length - 1}
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <div
          className="phone-scrim mt-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-end"
          aria-live="polite"
        >
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">
              <span>
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(featuredProducts.length).padStart(2, "0")}
              </span>
              <span>{catalog(active)}</span>
              <span
                className={`rounded-full px-2 py-0.5 font-sans text-[10px] normal-case tracking-normal ${stageStyles[current.stage]}`}
              >
                {current.stage}
              </span>
              {current.country && <span>{current.country}</span>}
            </div>
            <h3 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
              {current.name}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">
              {current.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-ink"
              onClick={() => setOpenIndex(active)}
            >
              Open the case
              <ArrowUpRight size={16} />
            </button>
            <Link href="/products" className="btn-ghost">
              All stories
            </Link>
          </div>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {openIndex !== null && (
              <CaseStudy
                index={openIndex}
                gl={gl}
                onClose={closeCase}
                onStep={stepCase}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
