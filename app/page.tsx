import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { GuideSection } from "@/components/guide-section"
import { PlanSection } from "@/components/plan-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { ExperienceSection } from "@/components/experience-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ProblemSection />
      <GuideSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <PlanSection />
      <CTASection />
      <Footer />
    </main>
  )
}
