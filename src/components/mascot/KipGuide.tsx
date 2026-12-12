"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Kip from "@/components/mascot/Kip";
import { featuredProducts } from "@/lib/constants";
import { useRoadState, type StationId } from "@/lib/road-store";
import { sound } from "@/lib/sound";

/** What Kip says at each stop. Click Kip for the next line. */
const lines: Record<StationId, string[]> = {
  start: [
    "Hi, I'm Kip. Scroll and I'll roll you through how KIPTECH builds things.",
    "Move your mouse. I lean where you lean.",
  ],
  road: [
    "Five gates, five steps. Nobody skips Design. I've tried.",
    "Every tile here is a decision someone thought hard about.",
  ],
  products: [
    "Coins ahead. Each one is a product they've built. I'm collecting.",
    "Hover a polaroid. They straighten up when you look at them.",
  ],
  night: [
    "Night shift. When the good code happens. Allegedly.",
    "I glow in the dark. Nobody asked me to. I just do.",
  ],
  faq: [
    "Questions? Good. I know the answers to most of these.",
    "Spoiler: yes, you own the code.",
  ],
  contact: [
    "That's the tour. Your road starts with that form.",
    "Fill it in. I'll keep the marble warm.",
  ],
};

/** A quip for each product coin, in order. */
const coinLines: Record<string, string> = {
  thru: "Coin one: Thru. Order ahead, skip the queue. My kind of app.",
  vibesbnb: "VibesBNB. Stays with personality. Like me.",
  difm: "DIFM. Find someone to handle the task. I'd outsource my rolling if I could.",
  gnez: "Gamerz Nation, an esports HQ. I'd be great at games if I had thumbs.",
  pawsbnb: "PawsBNB. Luxury stays for pets. Five for five, I'm basically rich.",
};

const SHOW_FOR = 7000;

export default function KipGuide() {
  const introOpen = useRoadState((s) => s.introOpen);
  const station = useRoadState((s) => s.station);
  const coins = useRoadState((s) => s.coins);

  const [text, setText] = useState<string | null>(null);
  const index = useRef<Record<string, number>>({});
  const lastCoins = useRef(0);
  const hideTimer = useRef<number>(0);

  const say = useCallback((line: string) => {
    setText(line);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setText(null), SHOW_FOR);
  }, []);

  // New station: say its first line.
  useEffect(() => {
    if (introOpen) return;
    index.current[station] = 0;
    const t = window.setTimeout(() => say(lines[station][0]), 500);
    return () => window.clearTimeout(t);
  }, [station, introOpen, say]);

  // New coin: a product quip and a chime.
  useEffect(() => {
    if (introOpen) {
      lastCoins.current = coins;
      return;
    }
    if (coins > lastCoins.current) {
      sound.coin(coins);
      const product = featuredProducts[coins - 1];
      if (product && coinLines[product.slug]) say(coinLines[product.slug]);
    }
    lastCoins.current = coins;
  }, [coins, introOpen, say]);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const next = () => {
    sound.click();
    const list = lines[station];
    const i = ((index.current[station] ?? 0) + 1) % list.length;
    index.current[station] = i;
    say(list[i]);
  };

  return (
    <AnimatePresence>
      {!introOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 }}
          className="fixed bottom-[5.25rem] right-4 z-40 flex items-end gap-2 md:bottom-24 md:right-6"
        >
          <AnimatePresence mode="wait">
            {text && (
              <motion.p
                key={text}
                role="status"
                initial={{ opacity: 0, x: 10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 6, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="mb-6 max-w-[220px] rounded-2xl rounded-br-md border border-white/70 bg-white/90 px-3.5 py-2.5 text-[13px] leading-snug text-ink shadow-card backdrop-blur md:max-w-[260px]"
              >
                {text}
              </motion.p>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={next}
            className="shrink-0 transition-transform hover:-translate-y-1 active:scale-95"
            aria-label="Kip, the KIPTECH mascot. Click for another line."
          >
            <Kip size={60} talking={Boolean(text)} className="md:h-[72px] md:w-[72px]" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
