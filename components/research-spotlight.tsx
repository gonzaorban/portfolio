"use client"

import {
  FlaskConical,
  Award,
  Linkedin,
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
} from "lucide-react"
import {
  FeatureBand,
  SectionHeading,
  BandProse,
  BandHighlights,
  BandTopics,
  type BandAccent,
  type BandHighlight,
  type BandImage,
  type BandLink,
  type BandTopic,
} from "@/components/feature-band"
import { useLanguage, type Translate } from "@/components/language-provider"

interface ResearchItem {
  // Ancla de la franja (/#slug)
  slug: string
  // Tipo de trabajo, se muestra arriba del titulo
  kind: string
  // Los titulos de papers van siempre en su idioma original, no se traducen
  title: string
  // Institucion o congreso, bajo el titulo
  context: string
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
  links: BandLink[]
}

const getResearch = (t: Translate): ResearchItem[] => [
  {
    slug: "beca-cinaptic",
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
    links: [
      { url: "https://cinaptic-ciberseguridad.app", label: "Deploy", icon: Globe },
      {
        url: "https://www.linkedin.com/posts/gonzaorban_este-s%C3%A1bado-tuvimos-el-orgullo-de-exponer-activity-7469116587887845376-t5LU",
        label: t("Exposición en el Simposio", "Symposium Presentation"),
        icon: Linkedin,
      },
    ],
  },
  {
    slug: "paper-conaiisi-2025",
    kind: t("Presentación Paper", "Paper Presentation"),
    title:
      "Arquitectura híbrida para la detección de incidentes de seguridad en logs utilizando embeddings y aprendizaje automático clásico",
    context: t("13° CoNaIISI (RIISIC / UTN-FRC) · 2025", "13th CoNaIISI (RIISIC / UTN-FRC) · 2025"),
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
    <section id="investigacion" className="scroll-mt-20 pt-20">
      <SectionHeading icon={FlaskConical} title={t("Investigación", "Research")} />

      {research.map((item, index) => (
        <FeatureBand
          key={item.slug}
          id={item.slug}
          kicker={item.kind}
          index={index}
          total={research.length}
          title={item.title}
          icon={item.icon}
          accent={item.accent}
          cover={item.cover}
          links={item.links}
          meta={<span>{item.context}</span>}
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
