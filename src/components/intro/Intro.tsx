"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Kip from "@/components/mascot/Kip";
import { smoothScroll } from "@/components/road/SmoothScroll";
import { featuredProducts } from "@/lib/constants";
import { INTRO_KEY } from "@/lib/intro";
import { roadStore } from "@/lib/road-store";
import { sound, useSoundEnabled } from "@/lib/sound";


const LOG = [
  "› reading the brief ........... ok",
  "› sketching flows & screens ... ok",
  "› laying road tiles ........... ok",
  `› shipped: ${featuredProducts.map((p) => p.name).join(", ")}`,
  "✓ ready. waking up the mascot…",
];

type Phase = "ready" | "running" | "hello" | "leaving" | "done";

function lockScroll(lock: boolean) {
  const html = document.documentElement;
  html.dataset.scrollLocked = lock ? "true" : "false";
  html.style.overflow = lock ? "hidden" : "";
  if (lock) smoothScroll.lenis?.stop();
  else smoothScroll.lenis?.start();
}

/**
 * A playful boot-up screen: a liquid terminal "runs" KIPTECH, then Kip pops
 * out to say hi. Shown once per browser session; Skip or Esc closes it.
 */
export default function Intro() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [typed, setTyped] = useState<string[]>([]);
  const soundOn = useSoundEnabled();
  const runRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const reduce = useRef(false);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const finish = useCallback((fast = false) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    window.sessionStorage.setItem(INTRO_KEY, "seen");
    setPhase("leaving");
    timers.current.push(
      window.setTimeout(() => {
        setPhase("done");
        lockScroll(false);
        roadStore.set({ introOpen: false });
      }, fast ? 350 : 700),
    );
  }, []);

  // Skip entirely for repeat visits in this session (the inline script in the
  // page has already hidden the overlay before first paint).
  useEffect(() => {
    const seen =
      document.documentElement.classList.contains("intro-seen") ||
      window.sessionStorage.getItem(INTRO_KEY) === "seen" ||
      Boolean(window.location.hash);
    if (seen) {
      setPhase("done");
      roadStore.set({ introOpen: false });
      return;
    }
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lockScroll(true);
    runRef.current?.focus();
    const t = timers.current;
    return () => {
      t.forEach(clearTimeout);
      lockScroll(false);
    };
  }, []);

  const run = useCallback(() => {
    if (phase !== "ready") return;
    sound.click();
    setPhase("running");

    if (reduce.current) {
      setTyped(LOG);
      later(() => setPhase("hello"), 400);
      later(() => finish(), 2000);
      return;
    }

    // Type each log line a couple of characters at a time.
    let delay = 150;
    LOG.forEach((line, li) => {
      for (let c = 2; c <= line.length + 1; c += 2) {
        const upto = Math.min(c, line.length);
        later(() => {
          setTyped((prev) => {
            const next = [...prev];
            next[li] = line.slice(0, upto);
            return next;
          });
          if (upto % 6 === 0) sound.tick();
        }, delay);
        delay += 11;
      }
      delay += 140;
    });
    later(() => {
      setPhase("hello");
      sound.pop();
    }, delay + 200);
    later(() => finish(), delay + 2200);
  }, [phase, finish]);

  // Keyboard: Enter runs, Escape skips.
  useEffect(() => {
    if (phase === "done") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && phase === "ready") {
        e.preventDefault();
        run();
      } else if (e.key === "Escape") {
        finish(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, run, finish]);

  if (phase === "done") return null;

  return (
    <motion.div
      id="kip-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to KIPTECH"
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "linear-gradient(180deg, #F9D2B8 0%, #F6BC9F 45%, #EFC2CF 100%)" }}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait">
        {phase !== "hello" && phase !== "leaving" ? (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6, filter: "blur(8px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square w-[min(86vw,380px)] overflow-hidden rounded-[64px] shadow-polaroid"
            onClick={run}
          >
            <div className="intro-liquid absolute -inset-1/4" aria-hidden />
            <div className="absolute inset-0 rounded-[64px] border border-white/50 bg-[#2A1640]/30 backdrop-blur-sm" aria-hidden />

            <div className="relative flex h-full flex-col p-7 font-mono text-[11px] leading-relaxed text-white [text-shadow:0_1px_8px_rgba(60,20,40,0.45)] sm:text-xs">
              <div className="mb-4 flex gap-1.5" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-white/70" />
                <span className="h-2 w-2 rounded-full bg-white/50" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
              <p className="font-medium">
                $ kiptech init your-idea
                {phase === "ready" && <span className="intro-caret">▍</span>}
              </p>
              <div className="mt-2 space-y-0.5" aria-live="polite">
                {typed.map((line, i) => (
                  <p key={i} className={line.startsWith("✓") ? "font-medium" : "opacity-90"}>
                    {line}
                  </p>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 rounded-2xl bg-white/80 p-2 pl-4 text-ink [text-shadow:none]">
                <span className="text-[11px] text-ink/60">
                  Press <kbd className="rounded-md bg-ink/5 px-1.5 py-0.5 text-ink">return ⏎</kbd> to run
                </span>
                <button
                  ref={runRef}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    run();
                  }}
                  disabled={phase !== "ready"}
                  className="rounded-xl bg-ink px-3.5 py-2 text-[11px] font-medium text-white transition-opacity disabled:opacity-40"
                >
                  Run ⏎
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="hello"
            initial={{ opacity: 0, scale: 0.4, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="flex flex-col items-center gap-4"
          >
            <Kip size={132} talking />
            <p className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-ink shadow-soft">
              Oh, hi! I&apos;m Kip. Let&apos;s roll.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sound choice */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/70 p-1 text-xs shadow-soft backdrop-blur">
        <span className="px-2 text-ink/60">Sound</span>
        {[true, false].map((on) => (
          <button
            key={String(on)}
            type="button"
            onClick={() => sound.setEnabled(on)}
            aria-pressed={soundOn === on}
            className={`rounded-full px-3 py-1.5 transition-colors ${soundOn === on ? "bg-ink text-white" : "text-ink/60 hover:text-ink"}`}
          >
            {on ? "On" : "Off"}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => finish(true)}
        className="absolute bottom-7 right-6 text-xs text-ink/60 underline-offset-4 hover:text-ink hover:underline"
      >
        Skip intro
      </button>
    </motion.div>
  );
}
