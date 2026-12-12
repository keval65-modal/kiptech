"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle, MessageCircle } from "lucide-react";
import KiptechMap from "@/components/KiptechMap";
import { projectTypes, siteConfig } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/contact-message";

const inputClass =
  "w-full rounded-2xl border border-ink/10 bg-cream/60 px-4 py-3 text-ink placeholder:text-ink/35 outline-none transition-all focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/15";

const labelClass = "mb-2 block text-sm font-medium text-ink/80";

const directLinks = [
  { label: "WhatsApp", value: siteConfig.phone, href: `https://wa.me/${siteConfig.whatsapp}`, external: true },
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
  { label: "LinkedIn", value: "KIPTECH", href: siteConfig.social.linkedin, external: true },
  { label: "Instagram", value: "@kiptech", href: siteConfig.social.instagram, external: true },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    preferredDate: "",
    preferredTime: "",
    projectType: "",
    projectTypeOther: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.projectType) {
      setError("Please select a project type.");
      return;
    }
    if (formData.projectType === "other" && !formData.projectTypeOther.trim()) {
      setError("Please describe your project type.");
      return;
    }

    const url = buildWhatsAppUrl(formData, siteConfig.whatsapp);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative px-6 pb-24 pt-12 md:px-12 lg:px-24 lg:pb-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Destination</p>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-7xl">
              Let&apos;s build <span className="text-brand">your road.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
              Tell us what you&apos;re making and where you&apos;re stuck. Fill in a few details and we&apos;ll open
              WhatsApp with your message ready to send.
            </p>

            <dl className="mt-10 max-w-md text-sm">
              {directLinks.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between border-b border-ink/10 py-3">
                  <dt className="text-ink/55">{item.label}</dt>
                  <dd>
                    <a
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex items-center gap-1 font-medium text-ink hover:text-brand-ink"
                    >
                      {item.value}
                      {item.external && <ArrowUpRight size={12} />}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-3">
                <dt className="text-ink/55">Studio</dt>
                <dd className="text-right">
                  <a
                    href={siteConfig.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink hover:text-brand-ink"
                  >
                    {siteConfig.address.full}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-4xl border border-ink/5 bg-white p-7 shadow-card md:p-10">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center">
                <CheckCircle size={44} className="mx-auto mb-4 text-emerald-500" />
                <h3 className="font-display text-2xl font-semibold tracking-tight">WhatsApp is ready</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-ink/65">
                  Your details are in the message. Hit send in WhatsApp and we&apos;ll reply within 24 hours.
                </p>
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-ink mt-6">
                    <MessageCircle size={16} />
                    Open WhatsApp again
                  </a>
                )}
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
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
                    <label htmlFor="email" className={labelClass}>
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
                  <label htmlFor="company" className={labelClass}>
                    Company <span className="font-normal text-ink/40">(optional)</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className={inputClass}
                    placeholder="Your company"
                  />
                </div>
                <fieldset>
                  <legend className={labelClass}>What do you want to build?</legend>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((type) => {
                      const on = formData.projectType === type.value;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          aria-pressed={on}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              projectType: type.value,
                              projectTypeOther: type.value === "other" ? formData.projectTypeOther : "",
                            })
                          }
                          className={`rounded-full border px-3.5 py-2 text-sm transition-all ${
                            on
                              ? "border-ink bg-ink text-white"
                              : "border-ink/10 bg-cream/60 text-ink/75 hover:border-ink/30 hover:text-ink"
                          }`}
                        >
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                {formData.projectType === "other" && (
                  <div>
                    <label htmlFor="projectTypeOther" className={labelClass}>
                      Tell us your project type
                    </label>
                    <input
                      id="projectTypeOther"
                      type="text"
                      required
                      value={formData.projectTypeOther}
                      onChange={(e) => setFormData({ ...formData, projectTypeOther: e.target.value })}
                      className={inputClass}
                      placeholder="Describe your project"
                    />
                  </div>
                )}
                <div>
                  <p className={labelClass}>
                    Best time to talk? <span className="font-normal text-ink/40">(optional, IST)</span>
                  </p>
                  <div className="grid gap-5 sm:grid-cols-2">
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
                </div>
                {error && (
                  <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                )}
                <button type="submit" className="btn-ink w-full justify-center !py-4 sm:w-auto">
                  Continue on WhatsApp
                  <MessageCircle size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-4xl border border-ink/5 shadow-card">
          <KiptechMap />
        </div>
      </div>
    </section>
  );
}
