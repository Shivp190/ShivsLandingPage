const steps = [
  { name: "Sources", tool: "Sales files, exchange rate API", note: "Bad records planted on purpose" },
  { name: "Load", tool: "Python", note: "Safe to rerun, every batch logged" },
  { name: "Clean", tool: "dbt on PostgreSQL", note: "Typed, deduplicated, bad rows set aside" },
  { name: "Model", tool: "Star schema", note: "Customer and price history kept" },
  { name: "Report", tool: "KPI tables", note: "One definition for each metric" },
]

export function PipelineDiagram() {
  return (
    <figure>
      <ol className="grid gap-6 md:grid-cols-5 md:gap-5">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className="relative rounded-lg border border-border bg-secondary/50 p-4"
          >
            <p className="font-semibold text-foreground">{step.name}</p>
            <p className="mt-1 text-sm text-primary">{step.tool}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.note}</p>
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -bottom-6 left-1/2 flex h-6 w-5 -translate-x-1/2 items-center justify-center text-muted-foreground md:bottom-auto md:left-auto md:-right-5 md:top-1/2 md:translate-x-0 md:-translate-y-1/2"
              >
                <span className="rotate-90 md:rotate-0">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        How data moves through the platform, from raw files to KPI tables.
      </figcaption>
    </figure>
  )
}
