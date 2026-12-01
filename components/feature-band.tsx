"use client"

import type { CSSProperties, ReactNode } from "react"
import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { TechBadge } from "@/components/tech-badge"

/* ---------------------------------------------------------------
   Franja full bleed: cada item de la landing (proyecto, competencia,
   evento, investigacion) se muestra como un caso de estudio a todo el
   ancho. Arriba va la portada (imagen o, si no hay, un fondo generado con
   el color de acento y el icono) con el titulo encima; abajo, el contenido
   en dos columnas: cuerpo a la izquierda y ficha lateral a la derecha.
   --------------------------------------------------------------- */

export type BandAccent = "primary" | "accent" | "highlight"

export const accentStyles: Record<BandAccent, { text: string; textSoft: string; bg: string; border: string }> = {
  primary: {
    text: "text-primary",
    textSoft: "text-primary/70",
    bg: "bg-primary/10",
    border: "border-primary/30",
  },
  accent: {
    text: "text-accent",
    textSoft: "text-accent/70",
    bg: "bg-accent/10",
    border: "border-accent/30",
  },
  highlight: {
    text: "text-highlight",
    textSoft: "text-highlight/70",
    bg: "bg-highlight/10",
    border: "border-highlight/30",
  },
}

export interface BandImage {
  src: string
  alt: string
}

interface FeatureBandProps {
  // Ancla para compartir el item puntual (/#slug)
  id: string
  // Tipo de item, se muestra arriba del titulo ("Proyecto", "Competencia"...)
  kicker: string
  index: number
  total: number
  title: string
  icon: LucideIcon
  accent: BandAccent
  cover?: BandImage
  // Linea bajo el titulo: rol, fecha, lugar...
  meta?: ReactNode
  // Distintivo destacado bajo la linea de meta (p. ej. un puesto obtenido)
  badge?: ReactNode
  // Columna principal
  children: ReactNode
  // Ficha lateral (stack, links...)
  aside?: ReactNode
}

const pad = (n: number) => String(n).padStart(2, "0")

export function FeatureBand({
  id,
  kicker,
  index,
  total,
  title,
  icon: Icon,
  accent,
  cover,
  meta,
  badge,
  children,
  aside,
}: FeatureBandProps) {
  const styles = accentStyles[accent]
  // Los titulos largos (p. ej. el del paper) bajan un escalon para no ocupar media pantalla
  const longTitle = title.length > 60

  return (
    <article
      id={id}
      className="relative scroll-mt-16"
      style={{ "--band-accent": `var(--${accent})` } as CSSProperties}
    >
      {/* Portada a todo el ancho */}
      <div
        className={cn(
          "relative flex items-end overflow-hidden",
          cover ? "h-[68svh] min-h-[420px] max-h-[760px]" : "h-[46svh] min-h-[340px] max-h-[520px]",
        )}
      >
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className="band-cover absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div aria-hidden="true" className="band-fallback absolute inset-0">
            <Icon
              strokeWidth={0.75}
              className={cn(
                "absolute -right-[6vw] top-1/2 h-[min(70vw,30rem)] w-[min(70vw,30rem)] -translate-y-1/2 -rotate-6 opacity-[0.12]",
                styles.text,
              )}
            />
          </div>
        )}

        {/* Velo de contraste para el titulo; el fondo generado no lo necesita */}
        {cover && <div aria-hidden="true" className="band-scrim-cover absolute inset-0" />}

        {/* Hairline superior con el acento del item, separa una franja de la anterior */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--band-accent)] to-transparent opacity-40"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="container-wide relative z-10 pb-8 md:pb-12"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
            <span className={cn("font-semibold", styles.text)}>{pad(index + 1)}</span>
            <span aria-hidden="true" className={cn("h-px w-8 bg-current opacity-50", styles.text)} />
            <span className="text-muted-foreground">{kicker}</span>
            <span className="text-muted-foreground/60">/ {pad(total)}</span>
          </div>

          <h3
            className={cn(
              "max-w-5xl font-bold tracking-tight text-balance text-foreground",
              longTitle ? "text-2xl sm:text-3xl lg:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl",
            )}
          >
            {title}
          </h3>

          {meta && (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
              {meta}
            </div>
          )}

          {badge && <div className="mt-4">{badge}</div>}
        </motion.div>
      </div>

      {/* Contenido */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          "container-wide grid gap-10 pt-8 pb-20 md:pb-28 xl:gap-16",
          aside && "lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]",
        )}
      >
        <div className="min-w-0 space-y-8">{children}</div>
        {aside && <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">{aside}</aside>}
      </motion.div>
    </article>
  )
}

/* ----------------------------- Piezas ----------------------------- */

// Separador entre datos de la linea de meta
export function MetaDot() {
  return (
    <span aria-hidden="true" className="text-muted-foreground/50">
      ·
    </span>
  )
}

// Parrafos de descripcion: el primero funciona como bajada, mas grande
export function BandProse({ text }: { text: string | string[] }) {
  return (
    <div className="max-w-3xl space-y-4">
      {[text].flat().map((paragraph, i) => (
        <p
          key={paragraph}
          className={cn(
            "leading-relaxed",
            i === 0 ? "text-lg text-foreground/90 md:text-xl" : "text-base text-muted-foreground md:text-lg",
          )}
        >
          {paragraph}
        </p>
      ))}
    </div>
  )
}

export interface BandHighlight {
  icon: LucideIcon
  text: string
  // Rotulo opcional en negrita antes del texto ("Objetivo:", ...)
  label?: string
}

export function BandHighlights({ items, accent }: { items: BandHighlight[]; accent: BandAccent }) {
  const styles = accentStyles[accent]
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.text}
          className="flex items-start gap-3 rounded-lg border border-border/40 bg-[var(--surface)] p-4 text-sm"
        >
          <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md", styles.bg)}>
            <item.icon className={cn("h-4 w-4", styles.text)} />
          </span>
          <span className="leading-relaxed text-muted-foreground">
            {item.label && <span className="font-medium text-foreground">{item.label}: </span>}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

export interface BandStat {
  value: string
  label: string
}

export function BandStats({ items, accent }: { items: BandStat[]; accent: BandAccent }) {
  const styles = accentStyles[accent]
  return (
    <dl className={cn("grid grid-cols-2 gap-3", items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3")}>
      {items.map((stat) => (
        <div key={stat.label} className="rounded-lg border border-border/40 bg-[var(--surface)] px-4 py-4">
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <span className={cn("block text-3xl font-bold tabular-nums md:text-4xl", styles.text)}>{stat.value}</span>
            <span className="mt-1 block text-xs text-muted-foreground md:text-sm">{stat.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

// Galeria de fotos sin huecos: 2 columnas en celular y 3 desde md (2 si son 2 o 4 fotos).
// Cuando la cuenta no cierra, la primera foto ocupa dos columnas.
export function BandGallery({ photos }: { photos: BandImage[] }) {
  const n = photos.length
  if (n === 0) return null
  const threeCols = n !== 2 && n !== 4
  const oddMobile = n % 2 === 1
  const wideOnMd = threeCols && n % 3 === 2
  return (
    <div className={cn("grid grid-cols-2 gap-3", threeCols && "md:grid-cols-3")}>
      {photos.map((photo, i) => (
        <a
          key={photo.src}
          href={photo.src}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group/photo block overflow-hidden rounded-lg border border-border/40",
            i === 0 && oddMobile && "col-span-2",
            i === 0 && wideOnMd && "md:col-span-2",
            i === 0 && oddMobile && threeCols && !wideOnMd && "md:col-span-1",
          )}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover/photo:scale-105"
          />
        </a>
      ))}
    </div>
  )
}

// Bloque de la ficha lateral con titulo en mono
export function BandAsideBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border/40 bg-[var(--surface)] p-5 backdrop-blur-sm">
      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{title}</h4>
      {children}
    </div>
  )
}

export function BandTech({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <TechBadge key={tech} name={tech} />
      ))}
    </div>
  )
}

export interface BandLink {
  url: string
  label: string
  icon: LucideIcon
  // Clase de color de globals.css (link-live, link-repo, link-linkedin...)
  className: string
}

export function BandLinks({ links }: { links: BandLink[] }) {
  return (
    <ul className="space-y-2.5">
      {links.map((link) => (
        <li key={link.url}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("link-anim text-sm font-medium", link.className)}
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

// Encabezado de cada seccion (Experiencia, Competencias...), sobre las franjas
export function SectionHeading({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle?: string }) {
  return (
    <div className="container-wide pb-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        </div>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>}
      </motion.div>
    </div>
  )
}
