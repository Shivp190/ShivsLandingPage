export function SkillsSection() {
  const skills = [
    { name: "SQL", level: 60 },
    { name: "Python", level: 50 },
    { name: "R", level: 50 },
    { name: "PowerBI", level: 60 },
    { name: "Excel", level: 75 },
    { name: "Data Analysis", level: 70 },
    { name: "SSIS", level: 70 },
    { name: "Visual Studio", level: 60 },
    { name: "C#", level: 60 },
  ]

  const categories = [
    {
      title: "Data Analysis & Visualization",
      skills: ["SQL", "Python", "R", "PowerBI", "Excel", "Data Modeling"],
    },
    {
      title: "Database & ETL",
      skills: ["SQL Server", "SSIS", "Database Design", "Data Integration"],
    },
    {
      title: "Programming & Tools",
      skills: ["Python", "R", "C#", "Visual Studio", "Git"],
    },
    {
      title: "Business Intelligence",
      skills: ["Dashboard Design", "KPI Development", "Reporting", "Data Storytelling"],
    },
  ]

  return (
    <section id="skills" className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-4">
            Technical Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            A comprehensive toolkit for turning data into actionable business intelligence.
          </p>
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skills.map((skill) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} />
          ))}
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-lg bg-secondary/50 border border-border"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-muted-foreground text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-foreground">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-1000"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}
