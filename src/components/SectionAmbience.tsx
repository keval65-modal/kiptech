"use client";

import Parallax from "@/components/ui/Parallax";

interface SectionAmbienceProps {
  variant?: "default" | "warm" | "cool";
}

export default function SectionAmbience({ variant = "default" }: SectionAmbienceProps) {
  const orbClass =
    variant === "warm"
      ? "bg-brand/10"
      : variant === "cool"
        ? "bg-magic-dark/12"
        : "bg-magic/10";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <Parallax speed={0.12} className="absolute -top-16 right-[8%]">
        <div className={`w-48 h-48 rounded-full blur-[80px] ${orbClass} animate-pulse-soft`} />
      </Parallax>

      <Parallax speed={0.18} offset={20} className="absolute bottom-0 left-[6%]">
        <div className="w-32 h-32 rounded-full border border-magic/10 animate-float-slow" />
      </Parallax>

      <Parallax speed={0.22} className="absolute top-1/3 right-[4%]">
        <div className="w-20 h-20 rounded-2xl border border-magic/15 rotate-12 animate-drift" />
      </Parallax>

      <Parallax speed={0.15} className="absolute bottom-1/4 left-[12%]">
        <span className="font-mono text-magic-light/10 text-sm animate-drift-slow">{`{ }`}</span>
      </Parallax>
    </div>
  );
}
