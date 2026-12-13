"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { featuredProducts, stations } from "@/lib/constants";
import { roadStore, useRoadState, type StationId } from "@/lib/road-store";
import { sound } from "@/lib/sound";

/** Sky gradients per station. The backdrop crossfades between them. */
const skies: Record<StationId, string> = {
  start: "linear-gradient(180deg, #F9D2B8 0%, #F6BC9F 45%, #EFC2CF 100%)",
  road: "linear-gradient(180deg, #F7C4A6 0%, #F1BBC4 55%, #DCCBEA 100%)",
  products: "linear-gradient(180deg, #F4A98E 0%, #E9A3B8 50%, #C9B3E6 100%)",
  night: "linear-gradient(180deg, #2A1B55 0%, #1B1238 55%, #0F0A22 100%)",
  faq: "linear-gradient(180deg, #F6F1EA 0%, #F6F1EA 100%)",
  contact: "linear-gradient(180deg, #F6F1EA 0%, #EEE6DB 100%)",
};

/** Deterministic star field so server and client render the same markup. */
const stars = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 9301 + n * 49297) * 233280;
    return x - Math.floor(x);
  };
  // Rounded so server and browser serialise identical style strings.
  const round = (n: number) => Math.round(n * 10) / 10;
  return { left: round(r(1) * 100), top: round(r(2) * 70), size: round(1 + r(3) * 2), delay: round(r(4) * 4) };
});

/**
 * Everything that frames the homepage journey: the sky behind the page,
 * the station rail on the left and the "shipped" counter.
 */
export default function RoadChrome() {
  const [active, setActive] = useState<StationId>("start");
  const coins = useRoadState((s) => s.coins);
  const introOpen = useRoadState((s) => s.introOpen);
  const lastCoins = useRef(coins);

  // Chime when the marble picks up a new coin (not on page load or while the intro is up).
  useEffect(() => {
    if (!introOpen && coins > lastCoins.current) sound.coin(coins);
    lastCoins.current = coins;
  }, [coins, introOpen]);

  // Which station is crossing the middle of the screen.
  useEffect(() => {
    const sections = stations
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as StationId);
            roadStore.set({ station: entry.target.id as StationId });
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isNight = active === "night";
  const activeIndex = stations.findIndex((s) => s.id === active);
  const total = featuredProducts.length;

  return (
    <>
      {/* Sky */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        {stations.map((s) => (
          <div
            key={s.id}
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-out"
            style={{ background: skies[s.id], opacity: active === s.id ? 1 : 0 }}
          />
        ))}

        {/* Sun glow for the daytime stations */}
        <div
          className="absolute -top-40 right-[8%] h-[38rem] w-[38rem] rounded-full transition-opacity duration-[1400ms]"
          style={{
            background: "radial-gradient(circle, rgba(255,240,220,0.9) 0%, rgba(255,214,180,0.35) 40%, transparent 70%)",
            opacity: activeIndex <= 2 ? 1 : 0,
          }}
        />

        {/* Stars for the night shift */}
        <div className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ opacity: isNight ? 1 : 0 }}>
          {stars.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Station rail */}
      <div
        aria-hidden
        className={`pointer-events-none fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block ${
          isNight ? "text-white" : "text-ink"
        } transition-colors duration-700`}
      >
        <div className="relative flex h-64 flex-col justify-between">
          <span className={`absolute left-[3px] top-0 h-full w-px ${isNight ? "bg-white/25" : "bg-ink/20"}`} />
          {stations.map((s, i) => {
            const on = i === activeIndex;
            const passed = i < activeIndex;
            return (
              <div key={s.id} className="relative flex items-center gap-3">
                <span
                  className={`h-[7px] w-[7px] rounded-full transition-all duration-500 ${
                    on ? "scale-125 bg-brand" : passed ? (isNight ? "bg-white/70" : "bg-ink/50") : isNight ? "bg-white/25" : "bg-ink/20"
                  }`}
                />
                <AnimatePresence>
                  {on && (
                    <motion.span
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      className="hidden font-mono text-[10px] uppercase tracking-[0.22em] 2xl:inline"
                    >
                      {s.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shipped counter */}
      <div
        className={`fixed bottom-6 left-6 z-40 flex items-center gap-2.5 rounded-full border px-3.5 py-2 font-mono text-xs backdrop-blur-xl transition-colors duration-700 ${
          isNight ? "border-white/15 bg-white/10 text-white" : "border-white/70 bg-white/60 text-ink shadow-soft"
        }`}
        aria-label={`${coins} of ${total} product coins collected`}
      >
        <span className="relative h-4 w-4 rounded-full bg-gradient-to-br from-brand-light to-brand-dark shadow-glow">
          <span className="absolute left-[3px] top-[3px] h-1.5 w-1.5 rounded-full bg-white/80" />
        </span>
        <span className="tabular-nums">
          <motion.span key={coins} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block font-medium">
            {String(coins).padStart(2, "0")}
          </motion.span>
          <span className="opacity-50"> / {String(total).padStart(2, "0")}</span>
        </span>
        <span className="hidden opacity-60 sm:inline">shipped</span>
      </div>
    </>
  );
}
