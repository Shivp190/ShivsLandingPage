import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Github } from "lucide-react"

import { ContactButtons } from "@/components/contact-buttons"
import { PipelineDiagram } from "@/components/pipeline-diagram"
import { PlantedErrorsChart } from "@/components/planted-errors-chart"
import { SkillTags } from "@/components/skill-tags"
import { Button } from "@/components/ui/button"
import { projects } from "@/lib/projects"
import { site } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  const title = `${project.title} | ${site.name}`
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description: project.summary,
      url: `/projects/${slug}`,
      type: "article",
      images: ["/opengraph-image"],
    },
  }
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-2xl font-bold text-foreground">{title}</h2>
      {children}
    </section>
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const isSales = slug === "sales-analytics-platform"

  return (
    <main id="main" className="px-6 py-12 md:py-16">
      <article className="max-w-5xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All projects
        </Link>
        <h1 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <dl className="mt-8 grid gap-6 border-y border-border py-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">My role</dt>
            <dd className="mt-1 text-foreground">{project.role}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Status</dt>
            <dd className="mt-1 text-foreground">{project.status}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <SkillTags skills={project.skills} />
          {project.repo && (
            <Button asChild>
              <a href={project.repo} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                View code
              </a>
            </Button>
          )}
        </div>

        <Section title="The problem">
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            {project.problem.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Section>

        {isSales && (
          <Section title="How it works">
            <PipelineDiagram />
          </Section>
        )}

        <Section title="What I decided">
          <div className="max-w-3xl space-y-6">
            {project.decisions.map((decision) => (
              <div key={decision.title}>
                <h3 className="text-lg font-semibold text-foreground">{decision.title}</h3>
                <p className="mt-1 text-lg leading-relaxed text-muted-foreground">
                  {decision.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {isSales && (
          <Section title="What I broke on purpose">
            <PlantedErrorsChart />
          </Section>
        )}

        <Section title="Where it stands">
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg leading-relaxed text-muted-foreground">
            {project.outcome.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </Section>

        <Section title="Limits">
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg leading-relaxed text-muted-foreground">
            {project.limits.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </Section>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
          <ContactButtons />
          <Link
            href={`/projects/${next.slug}`}
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          >
            Next: {next.title}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </main>
  )
}
