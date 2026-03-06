import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

export function ExperienceSection() {
  const experiences = [
    {
      period: "Nov 2025 - Present",
      role: "Data Scientist",
      company: "Health and Hope Clinic, Inc",
      description:
        "Transformed raw clinical data into decision-grade intelligence that secured funding, improved patient throughput, and gave the Board a clear line of sight into operational health.",
      skills: ["Python", "SQL", "Data Analysis", "PowerBI"],
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Y8pVXOoCdAC6NNjo47mwC5oy5Ge26b.png",
    },
    {
      period: "Jan 2026 - Dec 2027",
      role: "Master's in Data Science",
      company: "University of West Florida",
      description:
        "Pursuing advanced studies in data science, machine learning, and statistical modeling to deepen expertise in extracting insights from complex datasets.",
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
    <section id="experience" className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-4">
            Background
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Experience & Education
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            A foundation of academic excellence combined with real-world impact.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group p-6 md:p-8 rounded-lg bg-secondary/30 border border-border hover:border-primary/50 transition-colors"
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
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
