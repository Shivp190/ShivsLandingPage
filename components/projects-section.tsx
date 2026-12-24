import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import { SkillTags } from "@/components/skill-tags"
import { projects } from "@/lib/projects"

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-14 bg-card px-6 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Projects"
          intro="Each one covers the problem, what I decided and why, and what it can't tell you."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className={`relative flex flex-col rounded-lg border border-border bg-secondary/50 p-6 md:p-8 transition-colors hover:border-primary/50 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <p className="mb-2 text-sm text-muted-foreground">{project.kind}</p>
              <h3 className="mb-3 text-xl font-semibold text-foreground">{project.title}</h3>
              <p className="mb-5 max-w-3xl leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <div className="mb-6">
                <SkillTags skills={project.skills} />
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-auto inline-flex items-center gap-2 font-medium text-primary hover:underline after:absolute after:inset-0"
              >
                Read the write-up
                <span className="sr-only">for {project.title}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
