"use client"

import { 
  Folder, 
  Shield, 
  Server, 
  Users, 
  FileCode, 
  Lock, 
  TestTube, 
  GitBranch,
  Container,
  Boxes,
  Github,
  Linkedin,
  Globe
} from "lucide-react"
import {
  FeatureBand,
  SectionHeading,
  MetaDot,
  BandProse,
  BandHighlights,
  BandAsideBlock,
  BandTech,
  BandLinks,
  accentStyles,
  type BandAccent,
  type BandHighlight,
  type BandImage,
  type BandLink,
} from "@/components/feature-band"

interface Project {
  // Ancla de la franja (/#slug)
  slug: string
  title: string
  role: string
  context?: string
  // Un string es un parrafo; una lista se muestra como varios parrafos
  description: string | string[]
  highlights: BandHighlight[]
  tech: string[]
  icon: typeof Shield
  accent: BandAccent
  // Portada de la franja; sin imagen se genera un fondo con el acento y el icono
  cover?: BandImage
  liveUrl?: string
  repoUrl?: string
  linkedinUrl?: string
}

const projects: Project[] = [
  {
    slug: "sixty-club",
    title: "Sixty Club",
    role: "Full Stack Developer",
    context: "2026",
    description: "Desarrollo de plataforma integral para gestión de clubes.",
    highlights: [
      { icon: FileCode, text: "Documentación de API con OpenAPI/Swagger" },
      { icon: Lock, text: "Autenticación JWT con rotación de tokens y RBAC" },
      { icon: TestTube, text: "Suite de testing automatizado (Unitario, Integración, Seguridad)" },
      { icon: GitBranch, text: "Scripts Bash con estrategia Fail-Fast" },
    ],
    tech: ["Django", "Next.js", "PostgreSQL", "JWT", "RBAC"],
    icon: Users,
    accent: "primary",
    liveUrl: "https://www.sixtyclub.win/",
    linkedinUrl: "https://www.linkedin.com/posts/gonzaorban_orgulloso-de-lo-que-logramos-por-mas-proyectos-ugcPost-7458195361224880128-NUhm/",
  },
  {
    slug: "modulo-logistica",
    title: "Módulo Logística E-Commerce",
    role: "Backend Developer",
    context: "Proyecto Académico UTN 2025",
    description: "Co-desarrollo en ecosistema de microservicios (equipo de 30 personas), liderando el módulo de Logística.",
    highlights: [
      { icon: Boxes, text: "Clean Architecture y principios SOLID" },
      { icon: Shield, text: "DTOs para validación (prevención Mass Assignment)" },
      { icon: Lock, text: "Seguridad con Keycloak (SSO) y NGINX" },
      { icon: Container, text: "Despliegue con Docker" },
    ],
    tech: ["NestJS", "Next.js", "MySQL", "Keycloak", "NGINX"],
    icon: Server,
    accent: "accent",
    repoUrl: "https://github.com/FRRe-DS/2025-03-TPI",
    linkedinUrl: "https://www.linkedin.com/posts/gonzaorban_de-la-teor%C3%ADa-a-la-pr%C3%A1ctica-microservicios-activity-7402749299010428928-mS7Y",
  },
]

export function ProjectBento() {
  return (
    <section id="experiencia" className="scroll-mt-20 pt-20">
      <SectionHeading icon={Folder} title="Experiencia y Proyectos" />

      {projects.map((project, index) => {
        const links: BandLink[] = [
          project.liveUrl && { url: project.liveUrl, label: "Ver Deploy", icon: Globe, className: "link-live" },
          project.repoUrl && { url: project.repoUrl, label: "Ver Repositorio", icon: Github, className: "link-repo" },
          project.linkedinUrl && { url: project.linkedinUrl, label: "LinkedIn", icon: Linkedin, className: "link-linkedin" },
        ].filter((link): link is BandLink => Boolean(link))

        return (
          <FeatureBand
            key={project.slug}
            id={project.slug}
            kicker="Proyecto"
            index={index}
            total={projects.length}
            title={project.title}
            icon={project.icon}
            accent={project.accent}
            cover={project.cover}
            meta={
              <>
                <span className={`font-mono ${accentStyles[project.accent].text}`}>{project.role}</span>
                {project.context && (
                  <>
                    <MetaDot />
                    <span>{project.context}</span>
                  </>
                )}
              </>
            }
            aside={
              <>
                <BandAsideBlock title="Stack">
                  <BandTech items={project.tech} />
                </BandAsideBlock>
                {links.length > 0 && (
                  <BandAsideBlock title="Links">
                    <BandLinks links={links} />
                  </BandAsideBlock>
                )}
              </>
            }
          >
            <BandProse text={project.description} />
            <BandHighlights items={project.highlights} accent={project.accent} />
          </FeatureBand>
        )
      })}
    </section>
  )
}
