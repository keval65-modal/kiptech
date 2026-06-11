"use client";

import { useEffect, useState, type CSSProperties } from "react";

export type ParallaxOffset = {
  mouseX: number;
  mouseY: number;
  scrollY: number;
};

export function useParallaxMotion(): ParallaxOffset {
  const [offset, setOffset] = useState<ParallaxOffset>({
    mouseX: 0,
    mouseY: 0,
    scrollY: 0,
  });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onMove = (e: MouseEvent) => {
      setOffset((prev) => ({
        ...prev,
        mouseX: e.clientX / window.innerWidth - 0.5,
        mouseY: e.clientY / window.innerHeight - 0.5,
      }));
    };

    const onScroll = () => {
      setOffset((prev) => ({ ...prev, scrollY: window.scrollY }));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return offset;
}

export function parallaxTransform(
  offset: ParallaxOffset,
  depth: number,
  axis: "x" | "y" | "both" = "both"
): CSSProperties {
  const scrollShift = offset.scrollY * depth * 0.08;
  const mouseShiftX = offset.mouseX * depth * 28;
  const mouseShiftY = offset.mouseY * depth * 28;

  const x = axis !== "y" ? mouseShiftX : 0;
  const y =
    axis !== "x"
      ? mouseShiftY + (axis === "y" ? scrollShift : scrollShift * 0.6)
      : 0;

  return { transform: `translate3d(${x}px, ${y}px, 0)` };
}
