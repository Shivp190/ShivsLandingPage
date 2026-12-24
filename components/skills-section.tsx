import { SectionHeading } from "@/components/section-heading"

const groups = [
  { title: "Languages", skills: ["SQL", "Python", "R", "C#"] },
  {
    title: "Databases and pipelines",
    skills: ["SQL Server", "SSIS", "PostgreSQL", "dbt", "Docker", "Git"],
  },
  { title: "Reporting", skills: ["Power BI", "Excel", "Data modeling", "KPI development"] },
]

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-14 bg-card px-6 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Skills" />
        <dl className="divide-y divide-border border-y border-border">
          {groups.map((group) => (
            <div key={group.title} className="grid gap-1 py-4 md:grid-cols-4 md:gap-8">
              <dt className="font-semibold text-foreground">{group.title}</dt>
              <dd className="text-muted-foreground md:col-span-3">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
