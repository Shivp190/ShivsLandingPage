import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

export function CTASection() {
  const transformations = [
    "From scattered spreadsheets to unified dashboards",
    "From gut feelings to data-backed decisions",
    "From missed opportunities to proactive insights",
    "From complex reports to clear visualizations",
  ]

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Success/Failure Stakes - StoryBrand element */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="p-8 rounded-lg bg-card border border-border">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Without Data Expertise
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Decisions based on incomplete information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Competitors who leverage data will outpace you</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Valuable insights remain hidden in raw data</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-lg bg-primary/10 border border-primary/30">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              With Data-Driven Decisions
            </h3>
            <ul className="space-y-3 text-foreground">
              {transformations.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Transform Your Data?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            Let&apos;s discuss how I can help you unlock the full potential of your 
            data and drive meaningful business outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              asChild
            >
              <a href="mailto:shivpatel0190@gmail.com">
                Get In Touch
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:bg-secondary"
              asChild
            >
              <a
                href="https://linkedin.com/in/shiv-patel-59b396298"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
