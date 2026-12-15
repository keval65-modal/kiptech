"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from "lucide-react";
import Logo from "@/components/Logo";
import { navLinks } from "@/lib/constants";
import { sound, useSoundEnabled } from "@/lib/sound";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const soundOn = useSoundEnabled();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On phones, scrolling the page closes the open menu so it never covers the content.
  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 40) setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 md:px-4 ${
          scrolled ? "border border-white/70 bg-white/60 shadow-soft backdrop-blur-xl" : "border border-transparent"
        }`}
      >
        <Link href="/" aria-label="KIPTECH, back to top" className="pl-1">
          <Logo height={30} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-ink/70 transition-colors hover:bg-white/70 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => sound.setEnabled(!soundOn)}
            className="flex h-10 items-center gap-1.5 rounded-full px-3 text-ink/70 transition-colors hover:bg-white/70 hover:text-ink"
            aria-pressed={soundOn}
            aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
          >
            {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] lg:inline">Sound</span>
          </button>
          <Link href="/#contact" className="btn-ink hidden !py-2.5 sm:inline-flex">
            Start a project
            <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-ink md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-card mx-auto mt-2 flex max-w-7xl flex-col p-3 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base text-ink/80 hover:bg-white/70"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#contact" onClick={() => setOpen(false)} className="btn-ink mt-2 justify-center">
              Start a project
              <ArrowUpRight size={16} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
