"use client";

import { useEffect, useId, useRef, useState } from "react";

type KipProps = {
  size?: number;
  /** Animates the mouth while a speech bubble is showing. */
  talking?: boolean;
  /** Eyes follow the pointer. */
  watch?: boolean;
  className?: string;
};

/**
 * Kip: KIPTECH's mascot. A glossy coral pebble with the logo's notch on its
 * head, big curious eyes and a lot of opinions.
 */
export default function Kip({ size = 72, talking = false, watch = true, className = "" }: KipProps) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!watch) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(d / 200, 1) * 4;
        setLook({ x: (dx / d) * k, y: (dy / d) * k });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [watch]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={`kip-breathe overflow-visible ${className}`}
      role="img"
      aria-label="Kip, the KIPTECH mascot"
    >
      <defs>
        <radialGradient id={`body-${id}`} cx="36%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#FFB1A8" />
          <stop offset="38%" stopColor="#F6675E" />
          <stop offset="100%" stopColor="#B83A33" />
        </radialGradient>
        <radialGradient id={`rim-${id}`} cx="50%" cy="100%" r="60%">
          <stop offset="0%" stopColor="#B9A4F2" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#B9A4F2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Shadow */}
      <ellipse cx="60" cy="114" rx="30" ry="4.5" fill="#17131F" opacity="0.14" />

      {/* Body with the K logo's notch on top */}
      <path
        d="M30 18 Q30 12 36 12 L52 12 Q56 12 58 16 L62 24 L66 16 Q68 12 72 12 L84 12 Q110 12 110 52 L110 70 Q110 108 60 108 Q10 108 10 70 L10 52 Q10 26 30 18 Z"
        fill={`url(#body-${id})`}
      />
      <path
        d="M30 18 Q30 12 36 12 L52 12 Q56 12 58 16 L62 24 L66 16 Q68 12 72 12 L84 12 Q110 12 110 52 L110 70 Q110 108 60 108 Q10 108 10 70 L10 52 Q10 26 30 18 Z"
        fill={`url(#rim-${id})`}
      />

      {/* Gloss */}
      <ellipse cx="38" cy="34" rx="15" ry="8" fill="#FFFFFF" opacity="0.55" transform="rotate(-24 38 34)" />
      <circle cx="56" cy="24" r="2.6" fill="#FFFFFF" opacity="0.6" />

      {/* Cheeks */}
      <ellipse cx="28" cy="78" rx="7" ry="4" fill="#FFB7C5" opacity="0.6" />
      <ellipse cx="92" cy="78" rx="7" ry="4" fill="#FFB7C5" opacity="0.6" />

      {/* Eyes */}
      <g className="kip-blink">
        {[42, 78].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy="60" rx="12.5" ry="14.5" fill="#FFFFFF" />
            <g style={{ transform: `translate(${look.x}px, ${look.y}px)`, transition: "transform 120ms ease-out" }}>
              <circle cx={cx} cy="61" r="7" fill="#17131F" />
              <circle cx={cx + 2.6} cy="57.6" r="2.4" fill="#FFFFFF" />
            </g>
          </g>
        ))}
      </g>

      {/* Mouth */}
      {talking ? (
        <ellipse cx="60" cy="86" rx="6" ry="4.5" fill="#5A1B17" className="kip-talk" />
      ) : (
        <path d="M53 84 Q60 90 67 84" stroke="#5A1B17" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
}
