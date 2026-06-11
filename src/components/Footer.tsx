import { Instagram } from "lucide-react";
import { siteConfig, footerLinks } from "@/lib/constants";
import Logo from "@/components/Logo";
import BrandName from "@/components/BrandName";

export default function Footer() {
  return (
    <footer className="bg-void text-foreground border-t border-magic/10 relative z-10">
      <div className="absolute inset-0 bg-gradient-to-t from-magic/5 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo height={36} />
            </div>
            <p className="text-muted max-w-md leading-relaxed">
              A software product studio building mobile apps, web platforms, AI-powered
              solutions, and custom business software for startups and enterprises.
            </p>
            <div className="flex gap-4 mt-6">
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
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted hover:text-magic-light transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted">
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
              <li>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-magic-light transition-colors leading-relaxed"
                >
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.city}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-magic/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted/60 text-sm">
            <span className="inline-flex items-center gap-1.5">
              &copy; {new Date().getFullYear()} <BrandName height={14} />. All rights reserved.
            </span>
          </p>
          <p className="text-muted/60 text-sm">
            Building technology that moves businesses forward.
          </p>
        </div>
      </div>
    </footer>
  );
}
