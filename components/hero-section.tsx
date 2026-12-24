"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
      {/* Background gradient accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Name and Navigation */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
                Shiv Patel
              </h1>
              <p className="text-xl md:text-2xl text-primary mt-2 font-medium">
                Data &amp; BI Analyst
              </p>
              <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
                I build reporting, data pipelines and analysis for a nonprofit free clinic.
              </p>
            </div>

            <nav className="flex flex-col gap-3">
              <NavLink href="#about" label="About" />
              <NavLink href="#skills" label="Skills" />
              <NavLink href="#projects" label="Projects" />
              <NavLink href="#experience" label="Experience" />
              <NavLink href="#contact" label="Contact" />
            </nav>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/Shivp190"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-6 h-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/shiv-patel-59b396298"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="w-6 h-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="mailto:shivpatel0190@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-6 h-6" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>

          {/* Right side - Value Proposition */}
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I&apos;m a Data &amp; BI Analyst and a data science master&apos;s student at the
              University of West Florida. At work I handle the whole path, from raw clinic data
              to the dashboards and statistics leadership uses.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I mostly work in <span className="text-primary font-medium">SQL</span>,{" "}
              <span className="text-primary font-medium">Python</span>,{" "}
              <span className="text-primary font-medium">R</span> and{" "}
              <span className="text-primary font-medium">Power BI</span>, and I came to data
              science from the business side with a degree in Management Information Systems.
            </p>
            <p className="text-foreground text-lg leading-relaxed">
              I&apos;m looking for my next role in data analysis, business intelligence or data
              science.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                asChild
              >
                <a href="#contact">Contact Me</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-secondary"
                asChild
              >
                <a href="#projects">View My Work</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors"
    >
      <span className="w-12 h-px bg-muted-foreground group-hover:w-20 group-hover:bg-foreground transition-all" />
      <span className="text-sm font-medium uppercase tracking-widest">{label}</span>
    </a>
  )
}
