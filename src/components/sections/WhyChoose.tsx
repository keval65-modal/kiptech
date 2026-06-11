"use client";

import { Target, Rocket, Layers, Cpu, Sparkles, HeartHandshake } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import BrandName from "@/components/BrandName";
import { whyChoose } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  target: <Target size={24} />,
  rocket: <Rocket size={24} />,
  layers: <Layers size={24} />,
  cpu: <Cpu size={24} />,
  sparkles: <Sparkles size={24} />,
  heart: <HeartHandshake size={24} />,
};

export default function WhyChoose() {
  return (
    <section id="why-us" className="section-padding bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div>
              <span className="text-magic-light text-sm font-semibold tracking-wide uppercase inline-flex items-center gap-1.5">
                Why <BrandName height={16} />
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight inline-flex items-center gap-2 flex-wrap">
                Why Choose <BrandName height={36} />
              </h2>
              <p className="text-muted mt-4 text-lg leading-relaxed">
                We&apos;re not just developers — we&apos;re product partners who understand
                what it takes to build software that users love and businesses depend on.
              </p>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-6">
            {whyChoose.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08} direction="left">
                <div className="flex gap-4 p-5 magic-card rounded-2xl">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center">
                    {iconMap[item.icon]}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
