import { existsSync } from "node:fs"
import { join } from "node:path"

export const site = {
  name: "Shiv Patel",
  role: "Data & BI Analyst",
  location: "Pensacola, FL",
  url: "https://shivs-landing-page.vercel.app",
  email: "shivpatel0190@gmail.com",
  linkedin: "https://linkedin.com/in/shiv-patel-59b396298",
  github: "https://github.com/Shivp190",
}

const RESUME_FILE = "Shiv_Patel_Resume.pdf"

// The resume buttons appear only when public/Shiv_Patel_Resume.pdf exists at build time.
export const resumeHref = existsSync(join(process.cwd(), "public", RESUME_FILE))
  ? `/${RESUME_FILE}`
  : null
