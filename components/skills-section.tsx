export function SkillsSection() {
  const categories = [
    {
      title: "Data Analysis & Visualization",
      skills: ["SQL", "Python", "R", "Power BI", "Excel", "Data Modeling"],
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
            The tools I use at work, in graduate school and in the projects below.
          </p>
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
