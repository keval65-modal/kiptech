"use client";

import {
  Target,
  Rocket,
  Sparkles,
  Layers,
  Cpu,
  Heart,
} from "lucide-react";
import SectionAmbience from "@/components/SectionAmbience";
import FadeIn from "@/components/ui/FadeIn";
import { whyChoose } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  target: <Target size={22} />,
  rocket: <Rocket size={22} />,
  sparkles: <Sparkles size={22} />,
  layers: <Layers size={22} />,
  cpu: <Cpu size={22} />,
  heart: <Heart size={22} />,
};

export default function WhyChoose() {
  return (
    <section id="why-us" className="section-padding relative overflow-hidden">
      <SectionAmbience />
      <div className="relative max-w-7xl mx-auto">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              {whyChoose.title}
            </h2>
            <p className="text-muted mt-6 text-lg leading-relaxed">{whyChoose.description}</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyChoose.items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.06}>
              <div className="magic-card rounded-2xl p-7 h-full hover:border-magic/35 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center mb-5">
                  {iconMap[item.icon]}
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
