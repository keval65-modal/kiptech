"use client";

import { ambientCodeSnippets, ambientSymbols, type AmbientSymbol } from "@/lib/ambient-animations";
import { parallaxTransform, useParallaxMotion } from "@/hooks/useParallaxMotion";

function AmbientShape({ symbol, index }: { symbol: AmbientSymbol; index: number }) {
  const animationClass =
    index % 3 === 0
      ? "animate-drift"
      : index % 3 === 1
        ? "animate-drift-slow"
        : "animate-float-slow";

  if (symbol.kind === "bracket") {
    return (
      <span
        className={`absolute font-mono text-magic-light/20 select-none ${animationClass}`}
        style={{
          top: symbol.top,
          left: symbol.left,
          fontSize: symbol.size,
          animationDelay: `${symbol.delay}s`,
        }}
      >
        {symbol.text}
      </span>
    );
  }

  if (symbol.kind === "ring") {
    return (
      <div
        className={`absolute rounded-full border border-magic/15 ${animationClass}`}
        style={{
          top: symbol.top,
          left: symbol.left,
          width: symbol.size,
          height: symbol.size,
          animationDelay: `${symbol.delay}s`,
        }}
      />
    );
  }

  if (symbol.kind === "square") {
    return (
      <div
        className={`absolute rounded-2xl border border-brand/15 bg-brand/5 rotate-12 ${animationClass}`}
        style={{
          top: symbol.top,
          left: symbol.left,
          width: symbol.size,
          height: symbol.size,
          animationDelay: `${symbol.delay}s`,
        }}
      />
    );
  }

  if (symbol.kind === "dot") {
    return (
      <div
        className={`absolute rounded-full bg-magic-light/40 animate-twinkle ${animationClass}`}
        style={{
          top: symbol.top,
          left: symbol.left,
          width: symbol.size,
          height: symbol.size,
          animationDelay: `${symbol.delay}s`,
        }}
      />
    );
  }

  if (symbol.kind === "cross") {
    return (
      <div
        className={`absolute text-magic/20 font-light ${animationClass}`}
        style={{
          top: symbol.top,
          left: symbol.left,
          fontSize: symbol.size,
          animationDelay: `${symbol.delay}s`,
        }}
      >
        +
      </div>
    );
  }

  return (
    <div
      className={`absolute border border-magic/20 bg-magic/5 rotate-45 ${animationClass}`}
      style={{
        top: symbol.top,
        left: symbol.left,
        width: symbol.size,
        height: symbol.size,
        clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        animationDelay: `${symbol.delay}s`,
      }}
    />
  );
}

export default function MagicBackground() {
  const offset = useParallaxMotion();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-[#0f0820] to-midnight" />

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(#c084fc 1px, transparent 1px), linear-gradient(90deg, #c084fc 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          ...parallaxTransform(offset, 0.15, "both"),
        }}
      />

      <div
        className="absolute -top-32 left-1/4 w-[640px] h-[640px] rounded-full bg-magic/12 blur-[130px] animate-pulse-soft"
        style={parallaxTransform(offset, 0.25)}
      />
      <div
        className="absolute bottom-1/5 right-[-5%] w-[560px] h-[560px] rounded-full bg-magic-dark/18 blur-[110px] animate-float-slow"
        style={parallaxTransform(offset, 0.4)}
      />
      <div
        className="absolute top-[42%] left-[-8%] w-[440px] h-[440px] rounded-full bg-brand/8 blur-[90px] animate-float-delayed"
        style={parallaxTransform(offset, 0.55)}
      />
      <div
        className="absolute top-[12%] right-[18%] w-[280px] h-[280px] rounded-full bg-magic-light/8 blur-[70px] animate-drift-slow"
        style={parallaxTransform(offset, 0.35)}
      />

      <div className="absolute inset-0" style={parallaxTransform(offset, 0.45)}>
        {ambientCodeSnippets.map((snippet, index) => (
          <span
            key={snippet.text + index}
            className={`absolute font-mono text-magic-light/10 whitespace-nowrap select-none ${
              index % 2 === 0 ? "animate-drift-slow" : "animate-drift"
            }`}
            style={{
              top: snippet.top,
              left: snippet.left,
              fontSize: snippet.size,
              animationDelay: `${snippet.delay}s`,
            }}
          >
            {snippet.text}
          </span>
        ))}
      </div>

      <div className="absolute inset-0" style={parallaxTransform(offset, 0.65)}>
        {ambientSymbols.map((symbol, index) => (
          <AmbientShape key={`${symbol.kind}-${index}`} symbol={symbol} index={index} />
        ))}
      </div>

      <div
        className="absolute inset-0 opacity-30"
        style={parallaxTransform(offset, 0.8, "y")}
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-magic-light/50 animate-twinkle"
            style={{
              width: i % 5 === 0 ? 2 : 1,
              height: i % 5 === 0 ? 2 : 1,
              left: `${(i * 19 + 5) % 100}%`,
              top: `${(i * 27 + 9) % 100}%`,
              animationDelay: `${(i % 10) * 0.45}s`,
              animationDuration: `${2.5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-midnight to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-midnight to-transparent" />
    </div>
  );
}
