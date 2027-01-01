import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { ResearchSpotlight } from "@/components/research-spotlight"
import { CybersecurityHub } from "@/components/cybersecurity-hub"
import { Certifications } from "@/components/certifications"
import { ProjectBento } from "@/components/project-bento"
import { Competitions } from "@/components/competitions"
import { Events } from "@/components/events"
import { TechStack } from "@/components/tech-stack"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export function HomePage() {
  return (
    <main className="min-h-screen bg-transparent">
      <Hero />
      <About />
      <ProjectBento />
      <Competitions />
      <Events />
      <ResearchSpotlight />
      <CybersecurityHub />
      <Certifications />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  )
}
