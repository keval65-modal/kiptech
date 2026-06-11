"use client";

import { useEffect, useRef, useState } from "react";

const TRAIL_LENGTH = 16;
const TRAIL_LERP = 0.32;

export default function MagicCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [frame, setFrame] = useState({
    pos: { x: 0, y: 0 },
    trail: Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 })),
  });

  const mouseRef = useRef({ x: 0, y: 0 });
  const trailRef = useRef(Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 })));

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    setEnabled(true);
    document.body.classList.add("magic-cursor-active");

    let raf = 0;

    const animate = () => {
      const target = mouseRef.current;
      const prev = trailRef.current;
      const next = [{ x: target.x, y: target.y }];

      for (let i = 0; i < TRAIL_LENGTH - 1; i++) {
        const follow = i === 0 ? next[0] : next[i];
        const point = prev[i];
        next.push({
          x: point.x + (follow.x - point.x) * TRAIL_LERP,
          y: point.y + (follow.y - point.y) * TRAIL_LERP,
        });
      }

      trailRef.current = next;
      setFrame({ pos: next[0], trail: next });
      raf = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("magic-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {frame.trail.map((point, index) => {
        if (index === 0) return null;

        const t = index / (TRAIL_LENGTH - 1);
        const size = 10 * (1 - t * 0.88);
        const opacity = 0.5 * (1 - t * 0.92);

        return (
          <div
            key={index}
            className="fixed pointer-events-none z-[9998] rounded-full"
            style={{
              left: point.x,
              top: point.y,
              width: size,
              height: size,
              opacity,
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, rgba(233, 213, 255, 0.95) 0%, rgba(168, 85, 247, 0.45) 45%, transparent 72%)",
              boxShadow: `0 0 ${14 - t * 10}px rgba(168, 85, 247, ${0.45 - t * 0.35})`,
            }}
          />
        );
      })}

      {visible && (
        <div
          className="fixed pointer-events-none z-[9999]"
          style={{
            left: frame.pos.x,
            top: frame.pos.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div
            className={`rounded-full border border-magic-light/50 transition-all duration-200 ${
              clicking ? "w-5 h-5 bg-magic/25 border-magic-light/70" : "w-7 h-7"
            }`}
            style={{ boxShadow: "0 0 16px rgba(168, 85, 247, 0.45)" }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-magic-light shadow-magic" />
        </div>
      )}
    </>
  );
}
