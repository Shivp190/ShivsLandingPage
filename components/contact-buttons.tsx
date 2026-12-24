import { FileText, Github, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { resumeHref, site } from "@/lib/site"

const outline = "border-border hover:bg-secondary hover:text-foreground"

export function ContactButtons({ className }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className ?? ""}`}>
      {resumeHref && (
        <Button size="lg" asChild>
          <a href={resumeHref} target="_blank" rel="noopener noreferrer">
            <FileText aria-hidden="true" />
            Resume (PDF)
          </a>
        </Button>
      )}
      <Button
        size="lg"
        variant={resumeHref ? "outline" : "default"}
        className={resumeHref ? outline : undefined}
        asChild
      >
        <a href={`mailto:${site.email}`}>
          <Mail aria-hidden="true" />
          Email me
        </a>
      </Button>
      <Button size="lg" variant="outline" className={outline} asChild>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
          <Linkedin aria-hidden="true" />
          LinkedIn
        </a>
      </Button>
      <Button size="lg" variant="outline" className={outline} asChild>
        <a href={site.github} target="_blank" rel="noopener noreferrer">
          <Github aria-hidden="true" />
          GitHub
        </a>
      </Button>
    </div>
  )
}
