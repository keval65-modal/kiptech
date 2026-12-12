import Link from "next/link";
import Logo from "@/components/Logo";
import { buildKinds, featuredProducts, journeySteps, siteConfig } from "@/lib/constants";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-ink/10 bg-cream px-6 pb-24 pt-16 md:pb-10 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-medium">The road</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {journeySteps.map((s) => (
                <li key={s.id}>
                  <Link href="/#road" className="chip hover:border-ink/30 hover:text-ink">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Products</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {featuredProducts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products#${p.slug}`} className="chip hover:border-ink/30 hover:text-ink">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">What we build</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {buildKinds.slice(0, 6).map((k) => (
                <li key={k} className="chip">
                  {k}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Studio</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/65">
              <li>
                <Link href="/products" className="hover:text-ink">
                  All products
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-ink">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-ink">
                  Contact
                </Link>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-ink">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-ink/10 pt-6 text-xs text-ink/55 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Logo height={22} />
            <span>© {year} KIPTECH · {siteConfig.address.city.replace(/\s*\d+$/, "")}</span>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
          </div>
          <code className="font-mono text-ink/60 md:mr-16">
            <span className="text-brand">$</span> npx kiptech init your-idea
          </code>
        </div>
      </div>
    </footer>
  );
}
