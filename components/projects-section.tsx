import { Github } from "lucide-react"

const projects = [
  {
    title: "Sales Analytics Platform",
    summary:
      "An end-to-end warehouse for a simulated retailer. Python loads messy sales files into PostgreSQL, dbt turns them into a tested star schema, and KPI tables feed the reporting.",
    detail:
      "Bad records are planted on purpose and logged, so the tests can prove that every one was caught.",
    skills: ["Python", "PostgreSQL", "dbt", "Docker", "SQL"],
    href: "https://github.com/Shivp190/sales-analytics-platform",
  },
  {
    title: "Salivary pH and Life Satisfaction",
    summary:
      "Analysis code for a research paper under review. It tests whether salivary pH and life satisfaction are related after accounting for sleep and stress.",
    detail: "Co-author and lead data analyst. Participant data is kept private.",
    skills: ["Python", "Statistics", "SciPy", "Research"],
    href: "https://github.com/Shivp190/SalivaStudyPublication",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-4">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Work You Can Open and Read
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col p-6 md:p-8 rounded-lg bg-secondary/50 border border-border"
            >
              <h3 className="text-xl font-semibold text-foreground mb-3">{project.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">{project.summary}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">{project.detail}</p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {project.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                View code
                <span className="sr-only">for {project.title}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
