import { MessageSquare, Search, LineChart, Rocket } from "lucide-react"

export function PlanSection() {
  const steps = [
    {
      number: "01",
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Discovery Call",
      description:
        "We start with understanding your business challenges, data landscape, and what success looks like for your organization.",
    },
    {
      number: "02",
      icon: <Search className="w-6 h-6" />,
      title: "Data Assessment",
      description:
        "I analyze your existing data infrastructure, identify opportunities, and develop a roadmap for extracting maximum value.",
    },
    {
      number: "03",
      icon: <LineChart className="w-6 h-6" />,
      title: "Build & Visualize",
      description:
        "Using SQL, Python, R, and Power BI, I create dashboards and models that transform your data into clear, actionable insights.",
    },
    {
      number: "04",
      icon: <Rocket className="w-6 h-6" />,
      title: "Implement & Scale",
      description:
        "I help you implement data-driven processes and train your team to maintain and scale your analytics capabilities.",
    },
  ]

  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-4">
            The Process
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            A Simple Plan to Unlock Your Data
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            From chaos to clarity in four straightforward steps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative p-6 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-border" />
              )}

              <div className="text-4xl font-bold text-primary/20 mb-4">
                {step.number}
              </div>
              <div className="text-primary mb-3">{step.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
