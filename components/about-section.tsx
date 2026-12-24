import { BookOpen, FlaskConical, Users } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <p className="text-primary font-medium uppercase tracking-widest text-sm">About me</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              From messy data to a report people can trust
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              When I started at Health and Hope Clinic, reporting was disorganized, and collecting
              more data wasn&apos;t fixing it. I built a SQL Server pipeline and a Power BI platform
              so there&apos;s one consistent way to get a report.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Upper management uses three of those dashboards, and the same numbers go to the board
              and into our grant reporting. That work has helped secure funding and improve patient
              throughput.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I&apos;m also part of the team building an app to replace the clinic&apos;s 13-form
              paper intake packet. It&apos;s still in development. My part is the patient record
              integration, the database behind it and the finished PDFs.
            </p>
          </div>

          <div className="space-y-6">
            <FactCard
              icon={<BookOpen className="w-6 h-6" />}
              title="Education"
              description="M.S. in Data Science at the University of West Florida, 3.9 GPA, expected December 2027. B.S. in Management Information Systems, also from UWF, with a 3.83 program GPA, Dean's List and a Bright Futures Scholarship."
            />
            <FactCard
              icon={<FlaskConical className="w-6 h-6" />}
              title="Research"
              description="Co-author and lead data analyst on a paper under review. It asks whether salivary pH and life satisfaction are related once you account for sleep and stress."
            />
            <FactCard
              icon={<Users className="w-6 h-6" />}
              title="Community"
              description="Co-founded Pensacola Provides Food Assistance. As Grand Scribe of my Kappa Sigma chapter, I was named Outstanding Grand Scribe at the 2024 leadership conference."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function FactCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex gap-4 p-6 rounded-lg bg-secondary/50 border border-border">
      <div className="text-primary flex-shrink-0" aria-hidden="true">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
