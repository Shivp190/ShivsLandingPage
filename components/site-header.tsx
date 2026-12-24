import Link from "next/link"

import { site } from "@/lib/site"

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills", wideOnly: true },
  { href: "/#about", label: "About", wideOnly: true },
  { href: "/#contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 px-6 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded focus:bg-primary focus:px-3 focus:py-1 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="max-w-5xl mx-auto flex h-14 items-center justify-between gap-4">
        <Link href="/" className="whitespace-nowrap font-semibold text-foreground">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-4 sm:gap-6 text-sm">
            {links.map((link) => (
              <li key={link.href} className={link.wideOnly ? "hidden sm:block" : undefined}>
                <Link
                  href={link.href}
                  className="inline-block py-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
