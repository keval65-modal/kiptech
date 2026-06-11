import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { siteConfig, footerLinks } from "@/lib/constants";
import Logo from "@/components/Logo";
import BrandName from "@/components/BrandName";

export default function Footer() {
  return (
    <footer className="bg-void text-foreground border-t border-magic/10 relative z-10">
      <div className="absolute inset-0 bg-gradient-to-t from-magic/5 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <Logo height={36} />
            <p className="text-muted max-w-sm leading-relaxed mt-5 text-sm">
              A product engineering studio that partners with founders and businesses to design,
              build, and scale exceptional digital products — from mobile apps to enterprise platforms.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-magic/10 flex items-center justify-center hover:bg-magic transition-colors text-magic-light hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-magic/10 flex items-center justify-center hover:bg-magic transition-colors text-magic-light hover:text-white"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted hover:text-magic-light transition-colors inline-flex items-center gap-2">
                    {link.label}
                    {"badge" in link && link.badge && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-magic/15 text-magic-light">{link.badge}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted hover:text-magic-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted">Services</h4>
            <ul className="space-y-3 mb-8">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted hover:text-magic-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted">Contact</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-magic-light transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-magic-light transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-magic/10 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted/60 text-sm">
            &copy; {new Date().getFullYear()}{" "}
            <BrandName height={14} className="inline-flex align-middle mx-1" />
            All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm text-muted/60 hover:text-magic-light transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
