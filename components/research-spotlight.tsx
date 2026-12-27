"use client"

import {
  Award,
  Linkedin,
  MapPin,
  Microscope,
  CheckCircle2,
  Globe,
  ShieldCheck,
  Network,
  Radar,
  BrainCircuit,
  Trees,
  ChartScatter,
  MonitorCheck,
  Presentation,
  Gauge,
  ListChecks,
  FileCheck,
} from "lucide-react"
import {
  FeatureBand,
  BandProse,
  BandHighlights,
  BandTopics,
  BandGallery,
  MetaDot,
  type BandAccent,
  type BandGlance,
  type BandHighlight,
  type BandImage,
  type BandLink,
  type BandPhoto,
  type BandTopic,
} from "@/components/feature-band"
import { SectionOpener } from "@/components/section-opener"
import { useLanguage, type Translate } from "@/components/language-provider"

interface ResearchItem {
  // Ancla de la franja (/#slug)
  slug: string
  // Tipo de trabajo, se muestra arriba del titulo
  kind: string
  // Los titulos de papers van siempre en su idioma original, no se traducen
  title: string
  // Fila cerrada: nombre corto (si el titulo es largo) y lo que se lee al lado
  shortTitle?: string
  glance: BandGlance
  // Institucion o congreso, bajo el titulo
  context: string
  // Sede con enlace a Google Maps, al lado del contexto
  location?: { label: string; url: string }
  // Un string es un parrafo; una lista se muestra como varios parrafos
  description: string | string[]
  highlights?: BandHighlight[]
  topics: BandTopic[]
  // Aclaracion breve sobre el estado del trabajo
  status?: string
  icon: typeof Award
  accent: BandAccent
  // Portada de la franja; sin imagen se genera un fondo con el acento y el icono
  cover?: BandImage
  // Resto de las fotos: se acomodan abajo segun su tamaño real (width/height en pixeles)
  photos?: BandPhoto[]
  links: BandLink[]
}

const getResearch = (t: Translate): ResearchItem[] => [
  {
    slug: "beca-cinaptic",
    glance: { text: t("Beca de Investigación", "Research Scholarship") },
    kind: t("Beca de Investigación", "Research Scholarship"),
    title: "CInApTIC",
    context: t(
      "Centro de Investigación Aplicada a Tecnologías de la Información y Comunicación",
      "Center for Applied Research in Information and Communication Technologies",
    ),
    description:
      t(
        "Desarrollo de un Esquema de Ciberseguridad (Controles, Arquitecturas e Inteligencia de Amenazas) para Entornos Empresariales.",
        "Development of a Cybersecurity Framework (Controls, Architectures and Threat Intelligence) for Enterprise Environments.",
      ),
    topics: [
      { icon: ShieldCheck, label: "Security Controls" },
      { icon: Network, label: "Architectures" },
      { icon: Radar, label: "Threat Intel" },
    ],
    icon: Award,
    accent: "primary",
    cover: {
      src: "/research/cinaptic-equipo.jpg",
      alt: t("Foto grupal de integrantes de CInApTIC", "Group photo of CInApTIC members"),
      width: 1600,
      height: 1200,
      // Sube las caras de la primera fila para que el titulo no las tape
      position: "center 46%",
      rowPosition: "center 30%",
    },
    links: [
      { url: "https://cinaptic-ciberseguridad.app", label: "Deploy", icon: Globe },
    ],
  },
  {
    slug: "simposio-2026",
    shortTitle: t("Simposio 2026", "2026 Symposium"),
    glance: { text: t("Exposición de Póster", "Poster Presentation"), date: t("jun 2026", "Jun 2026") },
    kind: t("Exposición de Póster", "Poster Presentation"),
    title: "Desarrollo de un Esquema de Ciberseguridad para Entornos Empresariales",
    context: t(
      "4th Latin American Symposium on Education, Technology and Science · UTN FRRe · 6 de junio de 2026",
      "4th Latin American Symposium on Education, Technology and Science · UTN FRRe · June 6, 2026",
    ),
    description: [
      t(
        "Póster sobre M-GAP, un modelo para evaluar la madurez en ciberseguridad de las pymes: cerca del 80% no logra implementar un marco de gobernanza completo por falta de herramientas.",
        "Poster on M-GAP, a model to assess the cybersecurity maturity of small and medium-sized businesses: around 80% of them fail to implement a complete governance framework due to a lack of tools.",
      ),
      t(
        "La propuesta es una arquitectura híbrida, modular y auditable, desarrollada junto a Diego Bolatti, Tomas Duarte, Camila Zeniquel y Santiago Scacciaferro.",
        "The proposal is a hybrid, modular and auditable architecture, developed together with Diego Bolatti, Tomas Duarte, Camila Zeniquel and Santiago Scacciaferro.",
      ),
    ],
    highlights: [
      {
        icon: Gauge,
        label: "Scoring",
        text: t("Puntaje determinístico y trazable: el resultado se puede auditar.", "Deterministic and traceable: the result can be audited."),
      },
      {
        icon: BrainCircuit,
        label: t("IA acotada", "Bounded AI"),
        text: t("Solo interpreta y redacta los hallazgos, no define el puntaje.", "It only interprets and writes up the findings; it does not set the score."),
      },
    ],
    topics: [
      { icon: ShieldCheck, label: "NIST CSF 2.0" },
      { icon: ListChecks, label: "CIS Controls" },
      { icon: FileCheck, label: "ISO/IEC 27001" },
    ],
    status: t("Proyecto en desarrollo.", "Project in development."),
    icon: Presentation,
    accent: "highlight",
    cover: {
      src: "/research/simposio-2026-poster.jpg",
      alt: t(
        "Gonzalo Orban y tres integrantes del equipo junto al póster del proyecto en el simposio",
        "Gonzalo Orban and three team members next to the project poster at the symposium",
      ),
      width: 1512,
      height: 1008,
      // En celular encuadra a quienes estan a la izquierda; arriba quedan las caras
      position: "left top",
    },
    photos: [
      {
        src: "/research/simposio-2026-exposicion.jpg",
        alt: t(
          "Gonzalo Orban explica una diapositiva sobre el contexto local ante el público",
          "Gonzalo Orban explaining a slide about the local context to the audience",
        ),
        width: 1200,
        height: 800,
      },
      {
        src: "/research/simposio-2026-presentacion.jpg",
        alt: t(
          "Tres integrantes del equipo al comenzar la exposición, con el título del proyecto en la pantalla",
          "Three team members at the start of the presentation, with the project title on the screen",
        ),
        width: 1200,
        height: 900,
      },
      {
        src: "/research/simposio-2026-participantes.jpg",
        alt: t(
          "Foto grupal de participantes del simposio en la UTN FRRe",
          "Group photo of symposium participants at UTN FRRe",
        ),
        width: 1600,
        height: 1080,
      },
    ],
    links: [{ url: "https://lnkd.in/p/dX7rxQz6", label: "LinkedIn", icon: Linkedin }],
  },
  {
    slug: "paper-conaiisi-2025",
    // Con edicion y sede, para distinguirlo de los proximos CoNaIISI
    shortTitle: "CoNaIISI 2025",
    glance: { text: t("13° edición, Córdoba", "13th edition, Córdoba"), date: t("Presentación Paper · nov 2025", "Paper Presentation · Nov 2025") },
    kind: t("Presentación Paper", "Paper Presentation"),
    title:
      "Arquitectura híbrida para la detección de incidentes de seguridad en logs utilizando embeddings y aprendizaje automático clásico",
    context: t("13° CoNaIISI (RIISIC) · 6 y 7 de noviembre de 2025", "13th CoNaIISI (RIISIC) · November 6 and 7, 2025"),
    location: { label: "UTN Córdoba", url: "https://maps.app.goo.gl/AkL65zjsvzaNa8e98" },
    description:
      t(
        "Investigación y propuesta de una arquitectura híbrida diseñada para optimizar la detección de amenazas en entornos de SOC reales, desarrollada junto a Tomas Duarte.",
        "Research and proposal of a hybrid architecture designed to optimize threat detection in real SOC environments, developed together with Tomas Duarte.",
      ),
    highlights: [
      {
        icon: CheckCircle2,
        label: t("Objetivo", "Goal"),
        text: t("Equilibrar precisión y costo computacional en el análisis de logs.", "Balance accuracy and computational cost in log analysis."),
      },
      {
        icon: CheckCircle2,
        label: t("Innovación", "Innovation"),
        text: t(
          "Uso de Embeddings (LLMs) para análisis semántico sin datos etiquetados masivos.",
          "Use of Embeddings (LLMs) for semantic analysis without massive labeled datasets.",
        ),
      },
      {
        icon: CheckCircle2,
        label: t("Clasificación", "Classification"),
        text: t(
          "Integración de algoritmos clásicos (Random Forest / SVM) para detección eficiente.",
          "Integration of classical algorithms (Random Forest / SVM) for efficient detection.",
        ),
      },
    ],
    topics: [
      { icon: BrainCircuit, label: "LLMs" },
      { icon: Trees, label: "Random Forest" },
      { icon: ChartScatter, label: "SVM" },
      { icon: MonitorCheck, label: "SOC" },
    ],
    status: t(
      "Propuesta de investigación presentada y aprobada por comité académico.",
      "Research proposal presented and approved by an academic committee.",
    ),
    icon: Microscope,
    accent: "accent",
    cover: {
      src: "/research/conaiisi-2025-poster.jpg",
      alt: t(
        "Gonzalo Orban junto al póster de su trabajo en el CoNaIISI 2025",
        "Gonzalo Orban next to the poster of his work at CoNaIISI 2025",
      ),
      width: 1500,
      height: 1000,
      position: "left top",
      rowPosition: "center 8%",
    },
    photos: [
      {
        src: "/research/conaiisi-2025-panel.jpg",
        alt: t(
          "Panel de cuatro personas en el escenario, con la pantalla del XIII Congreso Nacional de Ingeniería Informática / Sistemas de Información en la UTN Córdoba",
          "Four-person panel on stage, with the screen of the 13th National Congress of Computer / Information Systems Engineering at UTN Córdoba",
        ),
        width: 1200,
        height: 926,
      },
      {
        src: "/research/conaiisi-2025-equipo.jpg",
        alt: t(
          "Gonzalo Orban y cuatro compañeros sentados en el Patio del Estudiante durante el congreso",
          "Gonzalo Orban and four peers sitting in the Patio del Estudiante courtyard during the congress",
        ),
        width: 960,
        height: 1280,
      },
    ],
    links: [
      {
        url: "https://www.linkedin.com/posts/gonzaorban_presentamos-nuestro-paper-en-el-13-conaiisi-activity-7393672118036496384-Xelh",
        label: "LinkedIn",
        icon: Linkedin,
      },
    ],
  },
]

export function ResearchSpotlight() {
  const { t } = useLanguage()
  const research = getResearch(t)

  return (
    <section id="investigacion" className="scroll-mt-14 pt-24 md:pt-32">
      <SectionOpener
        title={t("Investigación", "Research")}
        image={{ src: "/research/simposio-2026-exposicion.jpg", position: "15% 60%" }}
      />

      {research.map((item) => (
        <FeatureBand
          key={item.slug}
          id={item.slug}
          kicker={item.kind}
          title={item.title}
          shortTitle={item.shortTitle}
          glance={item.glance}
          icon={item.icon}
          accent={item.accent}
          cover={item.cover}
          links={item.links}
          gallery={item.photos && <BandGallery photos={item.photos} />}
          meta={
            <>
              <span>{item.context}</span>
              {item.location && (
                <>
                  <MetaDot />
                  <a
                    href={item.location.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t("Ver ubicación en Google Maps", "View location on Google Maps")}
                    className="inline-flex items-center gap-1.5 underline-offset-2 transition-colors hover:text-primary hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {item.location.label}
                  </a>
                </>
              )}
            </>
          }
        >
          <BandProse text={item.description} />
          <BandTopics items={item.topics} accent={item.accent} />
          {item.highlights && <BandHighlights items={item.highlights} accent={item.accent} />}
          {item.status && <p className="text-sm italic text-muted-foreground/70">{t("Estado", "Status")}: {item.status}</p>}
        </FeatureBand>
      ))}
    </section>
  )
}
