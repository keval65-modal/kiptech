import { Blocks, Lightbulb, PenTool, Rocket, TrendingUp, type LucideIcon } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { buildKinds, journeySteps } from "@/lib/constants";

const icons: Record<string, LucideIcon> = {
  lightbulb: Lightbulb,
  pen: PenTool,
  blocks: Blocks,
  rocket: Rocket,
  trending: TrendingUp,
};

export default function Journey() {
  return (
    <section id="road" className="relative px-6 py-24 md:px-12 lg:px-24 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="glass-card max-w-xl p-8 md:p-10">
          <p className="text-sm text-ink/60">How we build</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-5xl">
            Every product is a road. <span className="text-brand">We lay every tile.</span>
          </h2>

          <ol className="mt-8">
            {journeySteps.map((step, i) => {
              const Icon = icons[step.icon];
              return (
                <li key={step.id} className="flex gap-5 border-t border-ink/10 py-5">
                  <span className="mt-0.5 font-mono text-[11px] text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {step.title} <span className="font-normal text-ink/50">· {step.heading}</span>
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/65">{step.description}</p>
                  </div>
                  <Icon size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-ink/70" aria-hidden />
                </li>
              );
            })}
          </ol>
        </FadeIn>

        {/* Open sky between cards so the road and gates stay in view. */}
        <div className="h-24 lg:h-56" aria-hidden />

        <FadeIn className="glass-card max-w-lg p-8 md:p-10 lg:ml-[6%]">
          <p className="text-sm text-ink/60">What we build</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-4xl">
            Any road you need. <span className="text-brand">Paved properly.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/65">
            From a first MVP to systems that run a whole business. We also build and run products of our own,
            so we think like founders, not just contractors.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {buildKinds.map((kind) => (
              <li key={kind} className="chip">
                {kind}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
