"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Weighted, momentum-y scrolling so the marble feels like it has mass. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto"; // Lenis animates anchor jumps itself.

    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -80 } });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      html.style.scrollBehavior = previous;
    };
  }, []);

  return null;
}
