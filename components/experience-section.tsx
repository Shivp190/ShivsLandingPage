import Image from "next/image"

import { SectionHeading } from "@/components/section-heading"
import { SkillTags } from "@/components/skill-tags"

export function ExperienceSection() {
  const experiences = [
    {
      period: "Nov 2025 - Present",
      role: "Data & BI Analyst",
      company: "Health and Hope Clinic, Inc",
      description:
        "Built the clinic's Power BI reporting platform, SSIS and SQL Server pipelines, and statistical packages for grant reporting. That work has helped secure funding and improve patient throughput, and three of the dashboards are used by upper management.",
      skills: ["Power BI", "SQL Server", "SSIS", "Python", ".NET"],
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Y8pVXOoCdAC6NNjo47mwC5oy5Ge26b.png",
    },
    {
      period: "Jan 2026 - Dec 2027",
      role: "Master's in Data Science",
      company: "University of West Florida",
      description:
        "In progress, expected December 2027. Analytics and Modeling track, 3.9 GPA.",
      skills: ["Machine Learning", "Statistics", "R", "Python"],
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mA7rdl7pXkGR2lpmatw9ZoYaDJPWmy.png",
    },
    {
      period: "Aug 2021 - Dec 2024",
      role: "B.S. Management Information Systems",
      company: "University of West Florida",
      description:
        "Graduated with Dean's List honors (3.83 MIS GPA). Completed coursework in Business Systems Design, Database Systems, and Decision Support Systems.",
      skills: ["SQL", "C#", "SSIS", "Database Design"],
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mA7rdl7pXkGR2lpmatw9ZoYaDJPWmy.png",
    },
  ]

  return (
    <section id="experience" className="scroll-mt-14 px-6 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Experience and education" />

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-6 md:p-8 rounded-lg bg-secondary/30 border border-border"
            >
              <div className="grid md:grid-cols-4 gap-4 md:gap-8">
                <div className="text-muted-foreground text-sm">
                  {exp.period}
                </div>
                <div className="md:col-span-3">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-start gap-4">
                      {exp.logo && (
                        <div className="w-14 h-14 rounded-lg bg-background flex items-center justify-center flex-shrink-0 overflow-hidden p-1">
                          <Image
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            width={56}
                            height={56}
                            className="object-contain"
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {exp.role}
                        </h3>
                        <p className="text-primary">{exp.company}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <SkillTags skills={exp.skills} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
