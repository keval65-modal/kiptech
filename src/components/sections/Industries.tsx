"use client";

import {
  Rocket,
  HeartPulse,
  Pill,
  Hotel,
  Building2,
  ShoppingBag,
  Truck,
  Wrench,
  ShoppingCart,
  Briefcase,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { industries } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  rocket: <Rocket size={20} />,
  "heart-pulse": <HeartPulse size={20} />,
  pill: <Pill size={20} />,
  hotel: <Hotel size={20} />,
  building: <Building2 size={20} />,
  "shopping-bag": <ShoppingBag size={20} />,
  truck: <Truck size={20} />,
  wrench: <Wrench size={20} />,
  cart: <ShoppingCart size={20} />,
  briefcase: <Briefcase size={20} />,
};

export default function Industries() {
  return (
    <section id="industries" className="section-padding bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              Industries
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Industries We Build For
            </h2>
            <p className="text-muted mt-4 text-lg">
              Deep expertise across sectors where digital products create real competitive advantage.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {industries.map((industry, index) => (
            <FadeIn key={industry.name} delay={index * 0.04}>
              <div className="group flex flex-col items-center text-center p-5 rounded-2xl border border-magic/10 bg-elevated/30 hover:border-magic/35 hover:bg-elevated/60 hover:shadow-glow transition-all cursor-default">
                <div className="w-11 h-11 rounded-xl bg-magic/10 text-magic-light flex items-center justify-center mb-3 group-hover:bg-magic group-hover:text-white transition-colors">
                  {iconMap[industry.icon]}
                </div>
                <span className="text-sm font-medium leading-snug">{industry.name}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
