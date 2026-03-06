import { AlertTriangle, Clock, TrendingDown } from "lucide-react"

export function ProblemSection() {
  return (
    <section id="about" className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Data Without Direction Is Just Noise
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Organizations today are drowning in data but starving for insights. 
            Without the right expertise, critical decisions are made in the dark.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <ProblemCard
            icon={<TrendingDown className="w-8 h-8" />}
            title="Missed Opportunities"
            description="Valuable patterns and trends in your data go unnoticed, leaving money on the table and competitive advantages unexplored."
          />
          <ProblemCard
            icon={<Clock className="w-8 h-8" />}
            title="Slow Decision Making"
            description="Without clear analytics, teams spend weeks debating instead of acting. Speed to insight matters in today's market."
          />
          <ProblemCard
            icon={<AlertTriangle className="w-8 h-8" />}
            title="Risky Guesswork"
            description="Gut feelings aren't enough. Poor data practices lead to costly mistakes and misallocated resources."
          />
        </div>
      </div>
    </section>
  )
}

function ProblemCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="p-8 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors">
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
