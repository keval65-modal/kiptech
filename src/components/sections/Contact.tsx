"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Instagram, Linkedin, MessageCircle, Send, CheckCircle, MapPin, Loader2 } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import KiptechMap from "@/components/KiptechMap";
import { siteConfig } from "@/lib/constants";
import { formatContactPlainText } from "@/lib/contact-message";

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-void/50 border border-magic/20 text-foreground placeholder:text-muted/50 focus:border-magic focus:ring-2 focus:ring-magic/20 outline-none transition-all";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mailtoLink, setMailtoLink] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      const plainText = formatContactPlainText(formData);

      if (data.emailFallback) {
        const subject = encodeURIComponent(`Consultation request from ${formData.name}`);
        const body = encodeURIComponent(plainText);
        setMailtoLink(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`);
      }

      if (!data.whatsappSent && data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-magic-light text-sm font-semibold tracking-widest uppercase">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Let&apos;s Build Your Next Product
            </h2>
            <p className="text-muted mt-4 text-lg">
              Tell us about your vision. We&apos;ll respond within 24 hours with next steps.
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
                  <h3 className="text-2xl font-bold mb-2">Request Sent!</h3>
                  <p className="text-muted max-w-sm mx-auto">
                    Your consultation details were sent to our email and WhatsApp. We&apos;ll get back to you within 24 hours.
                  </p>
                  {mailtoLink && (
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 mt-4 text-sm text-magic-light hover:text-white transition-colors"
                    >
                      <Mail size={16} />
                      Also send via your email app
                    </a>
                  )}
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
                    <p className="block text-sm font-medium mb-2">
                      What is the best time to connect with you?
                    </p>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="preferredDate" className="sr-only">
                          Preferred date
                        </label>
                        <input
                          id="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className={`${inputClass} date-input`}
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>
                      <div>
                        <label htmlFor="preferredTime" className="sr-only">
                          Preferred time
                        </label>
                        <input
                          id="preferredTime"
                          type="time"
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className={`${inputClass} date-input`}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-muted/70 mt-2">Optional — pick a date and time that works for you (IST).</p>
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
                  {error && (
                    <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-magic to-magic-dark text-white font-medium rounded-2xl hover:shadow-magic transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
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
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 magic-card rounded-2xl group"
              >
                <div className="w-12 h-12 rounded-xl bg-magic/15 text-magic-light flex items-center justify-center group-hover:bg-magic group-hover:text-white transition-colors">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted">LinkedIn</p>
                  <p className="font-medium">KIPTECH</p>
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

              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 magic-card rounded-2xl group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted">WhatsApp</p>
                  <p className="font-medium">{siteConfig.phone}</p>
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
