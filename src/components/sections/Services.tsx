"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Globe,
  Brain,
  ShoppingBag,
  Cloud,
  Database,
  Server,
  Code,
  Palette,
  Building2,
} from "lucide-react";
import SectionAmbience from "@/components/SectionAmbience";
import FadeIn from "@/components/ui/FadeIn";
import { services } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  smartphone: <Smartphone size={22} />,
  globe: <Globe size={22} />,
  brain: <Brain size={22} />,
  shopping: <ShoppingBag size={22} />,
  cloud: <Cloud size={22} />,
  database: <Database size={22} />,
  server: <Server size={22} />,
  code: <Code size={22} />,
  palette: <Palette size={22} />,
  building: <Building2 size={22} />,
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-surface/30 relative overflow-hidden">
      <SectionAmbience variant="cool" />
      <div className="relative max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Engineering Services
            </h2>
            <p className="text-muted mt-4 text-lg">
              End-to-end product engineering — from strategy and design to launch and scale.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <FadeIn key={service.name} delay={index * 0.05}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group p-7 magic-card rounded-2xl h-full hover:border-magic/35 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center mb-5 group-hover:bg-magic group-hover:text-white transition-colors">
                  {iconMap[service.icon]}
                </div>
                <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
