export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
      {intro && (
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      )}
    </div>
  )
}
