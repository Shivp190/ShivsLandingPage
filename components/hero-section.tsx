import { MapPin } from "lucide-react"

import { ContactButtons } from "@/components/contact-buttons"
import { site } from "@/lib/site"

export function HeroSection() {
  return (
    <section className="px-6 pt-16 pb-14 md:pt-24 md:pb-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground">
          {site.name}
        </h1>
        <p className="mt-2 text-xl md:text-2xl font-medium text-primary">{site.role}</p>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" aria-hidden="true" />
          {site.location}
        </p>
        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-foreground">
          I built the reporting behind a nonprofit clinic&apos;s management dashboards and board numbers,
          and it has helped secure funding.
        </p>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          I&apos;m looking for a role in data analysis, business intelligence or data science.
        </p>
        <ContactButtons className="mt-8" />
      </div>
    </section>
  )
}
