"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Instagram, Send, CheckCircle, MapPin } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import KiptechMap from "@/components/KiptechMap";
import { siteConfig } from "@/lib/constants";

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-void/50 border border-magic/20 text-foreground placeholder:text-muted/50 focus:border-magic focus:ring-2 focus:ring-magic/20 outline-none transition-all";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-wide uppercase">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Let&apos;s Build Something Great
            </h2>
            <p className="text-muted mt-4 text-lg">
              Ready to start your project? Reach out and let&apos;s discuss how we can help.
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-8">
          <FadeIn direction="right" className="lg:col-span-3">
            <div className="magic-card rounded-3xl p-8 md:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle size={48} className="text-magic-light mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-muted">We&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={inputClass}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClass}
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={inputClass}
                      placeholder="Your company (optional)"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-magic to-magic-dark text-white font-medium rounded-2xl hover:shadow-magic transition-all"
                  >
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="lg:col-span-2">
            <div className="space-y-4 h-full">
              {[
                { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-5 magic-card rounded-2xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center group-hover:bg-magic group-hover:text-white transition-colors">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </a>
              ))}

              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 magic-card rounded-2xl group"
              >
                <div className="w-12 h-12 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center group-hover:bg-magic group-hover:text-white transition-colors shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted">Address</p>
                  <p className="font-medium leading-snug">{siteConfig.address.line1}</p>
                  <p className="text-sm text-muted">{siteConfig.address.line2}</p>
                  <p className="text-sm text-muted">{siteConfig.address.city}</p>
                </div>
              </a>

              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 magic-card rounded-2xl group"
              >
                <div className="w-12 h-12 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center group-hover:bg-magic group-hover:text-white transition-colors">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted">Instagram</p>
                  <p className="font-medium">@kiptech</p>
                </div>
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} className="mt-8">
          <div className="magic-card rounded-3xl overflow-hidden border border-magic/20">
            <KiptechMap />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
