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
  MessageSquare,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { services } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  smartphone: <Smartphone size={24} />,
  globe: <Globe size={24} />,
  brain: <Brain size={24} />,
  shopping: <ShoppingBag size={24} />,
  cloud: <Cloud size={24} />,
  database: <Database size={24} />,
  server: <Server size={24} />,
  code: <Code size={24} />,
  palette: <Palette size={24} />,
  message: <MessageSquare size={24} />,
};

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-wide uppercase">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Our Services
            </h2>
            <p className="text-muted mt-4 text-lg">
              End-to-end development capabilities to bring your vision to life.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map((service, index) => (
            <FadeIn key={service.name} delay={index * 0.05}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="group p-6 bg-elevated/40 rounded-2xl border border-magic/10 hover:border-magic/40 hover:bg-elevated/80 hover:shadow-glow transition-all cursor-default h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center mb-4 group-hover:bg-magic group-hover:text-white transition-colors">
                  {iconMap[service.icon]}
                </div>
                <h3 className="font-semibold text-sm leading-snug">{service.name}</h3>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
