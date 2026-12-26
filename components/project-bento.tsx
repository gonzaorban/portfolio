"use client"

import { 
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
  MetaDot,
  BandProse,
  BandHighlights,
  BandAsideBlock,
  BandTech,
  BandGallery,
  accentStyles,
  type BandAccent,
  type BandGlance,
  type BandHighlight,
  type BandImage,
  type BandLink,
  type BandPhoto,
} from "@/components/feature-band"
import { SectionOpener } from "@/components/section-opener"
import { useLanguage, type Translate } from "@/components/language-provider"

interface Project {
  // Ancla de la franja (/#slug)
  slug: string
  title: string
  // Fila cerrada: nombre corto (si el titulo es largo) y lo que se lee al lado
  shortTitle?: string
  glance: BandGlance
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
  // Resto de las imagenes: se acomodan abajo segun su tamaño real (width/height en pixeles)
  photos?: BandPhoto[]
  liveUrl?: string
  repoUrl?: string
  linkedinUrl?: string
}

const getProjects = (t: Translate): Project[] => [
  {
    slug: "sixty-club",
    glance: { text: "Full Stack Developer", date: "2026" },
    title: "Sixty Club",
    role: "Full Stack Developer",
    context: "2026",
    description: t("Desarrollo de plataforma integral para gestión de clubes.", "Development of an all-in-one club management platform."),
    highlights: [
      { icon: FileCode, text: t("Documentación de API con OpenAPI/Swagger", "API documentation with OpenAPI/Swagger") },
      { icon: Lock, text: t("Autenticación JWT con rotación de tokens y RBAC", "JWT authentication with token rotation and RBAC") },
      { icon: TestTube, text: t("Suite de testing automatizado (Unitario, Integración, Seguridad)", "Automated test suite (Unit, Integration, Security)") },
      { icon: GitBranch, text: t("Scripts Bash con estrategia Fail-Fast", "Bash scripts with a Fail-Fast strategy") },
    ],
    tech: ["Django", "Next.js", "PostgreSQL", "JWT", "RBAC"],
    icon: Users,
    accent: "primary",
    cover: {
      src: "/projects/sixty-club-equipo.jpg",
      alt: t("Selfie de los tres integrantes del equipo de Sixty Club al aire libre", "Outdoor selfie of the three Sixty Club team members"),
      width: 1600,
      height: 1200,
      // Sube las caras para que el titulo no las tape
      position: "center 78%",
      row: {
        src: "/projects/sixty-club-inicio.jpg",
        alt: t("Página de inicio del sitio de Sixty Rugby Club", "Sixty Rugby Club website home page"),
      },
      rowPosition: "center",
    },
    photos: [
      {
        src: "/projects/sixty-club-inicio.jpg",
        alt: t(
          "Página de inicio del sitio de Sixty Rugby Club, con el escudo sobre una foto del plantel y la hinchada",
          "Sixty Rugby Club website home page, with the crest over a photo of the team and its supporters",
        ),
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/sixty-club-panel.jpg",
        alt: t(
          "Panel de gestión de Sixty Club con el último partido, el próximo y el acceso para registrar un entrenamiento",
          "Sixty Club management dashboard with the last match, the next one and a button to log a training session",
        ),
        width: 1170,
        height: 540,
      },
    ],
    liveUrl: "https://www.sixtyclub.win/",
    linkedinUrl: "https://www.linkedin.com/posts/gonzaorban_orgulloso-de-lo-que-logramos-por-mas-proyectos-ugcPost-7458195361224880128-NUhm/",
  },
  {
    slug: "modulo-logistica",
    shortTitle: t("Módulo Logística", "Logistics Module"),
    glance: { text: "Backend Developer", date: "UTN, 2025" },
    title: t("Módulo Logística E-Commerce", "E-Commerce Logistics Module"),
    role: "Backend Developer",
    context: t("Proyecto Académico UTN 2025", "UTN Academic Project 2025"),
    description: t(
      "Co-desarrollo en ecosistema de microservicios (equipo de 30 personas), liderando el módulo de Logística.",
      "Co-development within a microservices ecosystem (team of 30 people), leading the Logistics module.",
    ),
    highlights: [
      { icon: Boxes, text: t("Clean Architecture y principios SOLID", "Clean Architecture and SOLID principles") },
      { icon: Shield, text: t("DTOs para validación (prevención Mass Assignment)", "DTOs for validation (Mass Assignment prevention)") },
      { icon: Lock, text: t("Seguridad con Keycloak (SSO) y NGINX", "Security with Keycloak (SSO) and NGINX") },
      { icon: Container, text: t("Despliegue con Docker", "Deployment with Docker") },
    ],
    tech: ["NestJS", "TypeORM", "Next.js", "MySQL", "Keycloak", "NGINX"],
    icon: Server,
    accent: "accent",
    // Recorte horizontal de la foto original: la mitad de arriba era techo
    cover: {
      src: "/projects/modulo-logistica-equipo.jpg",
      alt: t(
        "Foto grupal del equipo del proyecto en el escenario, con la aplicación proyectada detrás",
        "Group photo of the project team on stage, with the application projected behind them",
      ),
      width: 2000,
      height: 860,
      // En la lista va la aplicacion: la foto del equipo ya abre la seccion
      row: {
        src: "/projects/modulo-logistica-inicio.jpg",
        alt: t("Página de inicio de EnviGo, la aplicación de logística", "Home page of EnviGo, the logistics app"),
      },
      rowPosition: "center 22%",
    },
    photos: [
      {
        src: "/projects/modulo-logistica-inicio.jpg",
        alt: t(
          "Página de inicio de EnviGo, la aplicación de logística, con accesos para calcular costos, crear y consultar envíos",
          "Home page of EnviGo, the logistics app, with options to calculate costs, create and track shipments",
        ),
        width: 1127,
        height: 552,
      },
      {
        src: "/projects/modulo-logistica-arquitectura.jpg",
        alt: t(
          "Arquitectura desplegada en Railway: API gateway y los backends de Logística y Stock, cada uno con su base de datos",
          "Architecture deployed on Railway: API gateway plus the Logistics and Stock backends, each with its own database",
        ),
        width: 1149,
        height: 501,
      },
    ],
    repoUrl: "https://github.com/FRRe-DS/2025-03-TPI",
    linkedinUrl: "https://www.linkedin.com/posts/gonzaorban_de-la-teor%C3%ADa-a-la-pr%C3%A1ctica-microservicios-activity-7402749299010428928-mS7Y",
  },
]

export function ProjectBento() {
  const { t } = useLanguage()
  const projects = getProjects(t)

  return (
    <section id="experiencia" className="scroll-mt-14 pt-24 md:pt-32">
      <SectionOpener
        title={t("Experiencia y Proyectos", "Experience and Projects")}
        image={{ src: "/projects/modulo-logistica-equipo.jpg", position: "center 40%" }}
      />

      {projects.map((project) => {
        const links: BandLink[] = []
        if (project.liveUrl) links.push({ url: project.liveUrl, label: "Deploy", icon: Globe })
        if (project.repoUrl) links.push({ url: project.repoUrl, label: t("Repositorio", "Repository"), icon: Github })
        if (project.linkedinUrl) links.push({ url: project.linkedinUrl, label: "LinkedIn", icon: Linkedin })

        return (
          <FeatureBand
            key={project.slug}
            id={project.slug}
            size="large"
            title={project.title}
            shortTitle={project.shortTitle}
            glance={project.glance}
            teaser={[project.description].flat()[0]}
            icon={project.icon}
            accent={project.accent}
            cover={project.cover}
            links={links}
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
            gallery={project.photos && <BandGallery photos={project.photos} />}
            aside={
              <>
                <BandAsideBlock title={t("Tecnologías", "Technologies")}>
                  <BandTech items={project.tech} />
                </BandAsideBlock>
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
