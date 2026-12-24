import { ContactButtons } from "@/components/contact-buttons"
import { SectionHeading } from "@/components/section-heading"
import { resumeHref } from "@/lib/site"

export function CTASection() {
  return (
    <section id="contact" className="scroll-mt-14 bg-card px-6 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Hiring for a data role?"
          intro={
            resumeHref
              ? "Email is the best way to reach me."
              : "Email is the best way to reach me, and I'll send my resume."
          }
        />
        <ContactButtons />
      </div>
    </section>
  )
}
