import { Award, BookOpen, Users } from "lucide-react"

export function GuideSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Guide Positioning */}
          <div className="space-y-6">
            <p className="text-primary font-medium uppercase tracking-widest text-sm">
              Your Guide
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              I Turn Complex Data Into Clear Action
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              With a Bachelor&apos;s in Management Information Systems and currently 
              pursuing a Master&apos;s in Data Science, I bridge the gap between 
              technical analysis and business strategy.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My experience as a Data &amp; BI Analyst at Health and Hope Clinic taught me 
              that the best insights are worthless if stakeholders can&apos;t understand 
              and act on them. I specialize in making data accessible and actionable.
            </p>
          </div>

          {/* Credentials */}
          <div className="space-y-6">
            <CredentialCard
              icon={<BookOpen className="w-6 h-6" />}
              title="Academic Excellence"
              description="3.9 GPA in the M.S. in Data Science (in progress). 3.83 GPA in the MIS program, Dean's List and Bright Futures Scholarship."
            />
            <CredentialCard
              icon={<Award className="w-6 h-6" />}
              title="Real-World Impact"
              description="Secured funding and improved patient throughput at Health and Hope Clinic through data-driven insights."
            />
            <CredentialCard
              icon={<Users className="w-6 h-6" />}
              title="Leadership Experience"
              description="Outstanding Grand Scribe at Kappa Sigma. Coordinated 100+ volunteer hours per member annually."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function CredentialCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex gap-4 p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors">
      <div className="text-primary flex-shrink-0">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
