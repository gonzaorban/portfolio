"use client"

import { FlaskConical, Award, Linkedin, Microscope, CheckCircle2, Globe } from "lucide-react"
import {
  FeatureBand,
  SectionHeading,
  BandProse,
  BandHighlights,
  BandAsideBlock,
  BandTech,
  BandLinks,
  type BandAccent,
  type BandHighlight,
  type BandImage,
  type BandLink,
} from "@/components/feature-band"

interface ResearchItem {
  // Ancla de la franja (/#slug)
  slug: string
  // Tipo de trabajo, se muestra arriba del titulo
  kind: string
  title: string
  // Institucion o congreso, bajo el titulo
  context: string
  // Un string es un parrafo; una lista se muestra como varios parrafos
  description: string | string[]
  highlights?: BandHighlight[]
  tags: string[]
  // Aclaracion breve sobre el estado del trabajo
  status?: string
  icon: typeof Award
  accent: BandAccent
  // Portada de la franja; sin imagen se genera un fondo con el acento y el icono
  cover?: BandImage
  links: BandLink[]
}

const research: ResearchItem[] = [
  {
    slug: "beca-cinaptic",
    kind: "Beca de Investigación",
    title: "CInApTIC",
    context: "Centro de Investigación Aplicada a Tecnologías de la Información y Comunicación",
    description:
      "Desarrollo de un Esquema de Ciberseguridad (Controles, Arquitecturas e Inteligencia de Amenazas) para Entornos Empresariales.",
    tags: ["Security Controls", "Architectures", "Threat Intel"],
    icon: Award,
    accent: "primary",
    links: [
      { url: "https://cinaptic-ciberseguridad.app", label: "Ver Deploy", icon: Globe, className: "link-live" },
      {
        url: "https://www.linkedin.com/posts/gonzaorban_este-s%C3%A1bado-tuvimos-el-orgullo-de-exponer-activity-7469116587887845376-t5LU",
        label: "Exposición en el Simposio",
        icon: Linkedin,
        className: "link-linkedin",
      },
    ],
  },
  {
    slug: "paper-conaiisi-2025",
    kind: "Presentación Paper",
    title:
      "Arquitectura híbrida para la detección de incidentes de seguridad en logs utilizando embeddings y aprendizaje automático clásico",
    context: "13° CoNaIISI (RIISIC / UTN-FRC) · 2025",
    description:
      "Investigación y propuesta de una arquitectura híbrida diseñada para optimizar la detección de amenazas en entornos de SOC reales, desarrollada junto a Tomas Duarte.",
    highlights: [
      {
        icon: CheckCircle2,
        label: "Objetivo",
        text: "Equilibrar precisión y costo computacional en el análisis de logs.",
      },
      {
        icon: CheckCircle2,
        label: "Innovación",
        text: "Uso de Embeddings (LLMs) para análisis semántico sin datos etiquetados masivos.",
      },
      {
        icon: CheckCircle2,
        label: "Clasificación",
        text: "Integración de algoritmos clásicos (Random Forest / SVM) para detección eficiente.",
      },
    ],
    tags: ["LLMs", "Random Forest", "SVM", "SOC"],
    status: "Propuesta de investigación presentada y aprobada por comité académico.",
    icon: Microscope,
    accent: "accent",
    links: [
      {
        url: "https://www.linkedin.com/posts/gonzaorban_presentamos-nuestro-paper-en-el-13-conaiisi-activity-7393672118036496384-Xelh",
        label: "LinkedIn",
        icon: Linkedin,
        className: "link-linkedin",
      },
    ],
  },
]

export function ResearchSpotlight() {
  return (
    <section id="investigacion" className="scroll-mt-20 pt-20">
      <SectionHeading icon={FlaskConical} title="Investigación" />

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
          meta={<span>{item.context}</span>}
          aside={
            <>
              <BandAsideBlock title="Temas">
                <BandTech items={item.tags} />
              </BandAsideBlock>
              {item.links.length > 0 && (
                <BandAsideBlock title="Links">
                  <BandLinks links={item.links} />
                </BandAsideBlock>
              )}
            </>
          }
        >
          <BandProse text={item.description} />
          {item.highlights && <BandHighlights items={item.highlights} accent={item.accent} />}
          {item.status && <p className="text-sm italic text-muted-foreground/70">Estado: {item.status}</p>}
        </FeatureBand>
      ))}
    </section>
  )
}
