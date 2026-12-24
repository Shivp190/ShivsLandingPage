import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-foreground font-semibold">Shiv Patel</p>
            <p className="text-muted-foreground text-sm">
              Data &amp; BI Analyst | Pensacola, FL
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:shivpatel0190@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm"
            >
              <Mail className="w-4 h-4" />
              shivpatel0190@gmail.com
            </a>
            <a
              href="https://github.com/Shivp190"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/shiv-patel-59b396298"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Shiv Patel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
