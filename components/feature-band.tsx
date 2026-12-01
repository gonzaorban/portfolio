"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type TouchEvent } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { ArrowUpRight, ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { TechBadge } from "@/components/tech-badge"

/* ---------------------------------------------------------------
   Franja full bleed: cada item de la landing (proyecto, competencia,
   evento, investigacion) se muestra como un caso de estudio a todo el
   ancho. Arriba va la portada (una imagen, varias en carrusel o, si no
   hay, un fondo generado con el color de acento y el icono) con el titulo
   y los links como botones encima; abajo, el contenido en dos columnas:
   cuerpo a la izquierda y ficha lateral a la derecha.
   --------------------------------------------------------------- */

// Tiempo que se muestra cada foto del carrusel antes de pasar a la siguiente
const SLIDE_MS = 6000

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
  // Encuadre dentro de la portada (object-position), p. ej. "center 30%" para no cortar cabezas
  position?: string
}

export interface BandLink {
  url: string
  label: string
  icon: LucideIcon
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
  // Una imagen o varias: con mas de una, la portada es un carrusel
  cover?: BandImage | BandImage[]
  // Linea bajo el titulo: rol, fecha, lugar...
  meta?: ReactNode
  // Distintivo destacado bajo la linea de meta (p. ej. un puesto obtenido)
  badge?: ReactNode
  // Botones en la portada; el primero es el principal (relleno)
  links?: BandLink[]
  // Columna principal
  children: ReactNode
  // Ficha lateral (stack, temas...)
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
  links = [],
  children,
  aside,
}: FeatureBandProps) {
  const styles = accentStyles[accent]
  // Los titulos largos (p. ej. el del paper) bajan un escalon para no ocupar media pantalla
  const longTitle = title.length > 60
  const images = cover ? [cover].flat() : []
  const hasImage = images.length > 0
  const carousel = useCarousel(images.length)

  return (
    <article
      id={id}
      className="relative scroll-mt-16"
      style={{ "--band-accent": `var(--${accent})` } as CSSProperties}
    >
      {/* Portada a todo el ancho */}
      <div
        ref={carousel.ref}
        {...carousel.handlers}
        // Altura minima (no fija): si el titulo y los botones no entran, por ejemplo en
        // celular, la portada crece en vez de cortar el contenido por arriba
        className={cn(
          "relative flex items-end overflow-hidden pt-28",
          hasImage ? "min-h-[clamp(460px,68svh,760px)]" : "min-h-[clamp(380px,46svh,540px)]",
        )}
      >
        {hasImage ? (
          images.map((image, i) => {
            const active = i === carousel.active
            return (
              <img
                key={image.src}
                src={image.src}
                alt={active ? image.alt : ""}
                aria-hidden={!active}
                loading="lazy"
                style={{ objectPosition: image.position }}
                className={cn(
                  "band-cover absolute inset-0 h-full w-full object-cover",
                  // Fundido entre fotos y un zoom lento sobre la activa (solo en carrusel)
                  carousel.enabled &&
                    "transition-[opacity,transform] ease-out motion-reduce:transform-none motion-reduce:transition-none",
                  // La que sale vuelve a su escala recien cuando ya es invisible, para que no salte
                  carousel.enabled &&
                    (active ? "scale-[1.06] duration-[1200ms,7000ms]" : "scale-100 duration-[1200ms,0ms] delay-[0ms,1200ms]"),
                  active ? "opacity-100" : "opacity-0",
                )}
              />
            )
          })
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
        {hasImage && <div aria-hidden="true" className="band-scrim-cover absolute inset-0" />}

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

          {/* Botones de links y, si hay varias fotos, los controles del carrusel */}
          {(links.length > 0 || carousel.enabled) && (
            <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              {links.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  {links.map((link, i) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn("band-button", i === 0 ? "band-button-primary" : "band-button-secondary")}
                    >
                      <link.icon className="h-4 w-4" />
                      {link.label}
                      <ArrowUpRight className="band-button-arrow h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}

              {carousel.enabled && (
                <CarouselControls
                  count={images.length}
                  active={carousel.active}
                  onSelect={carousel.goTo}
                  onPrev={carousel.prev}
                  onNext={carousel.next}
                />
              )}
            </div>
          )}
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

/* ----------------------------- Carrusel ----------------------------- */

// Estado del carrusel de la portada: avanza solo mientras la franja esta en
// pantalla, se pausa con el mouse encima o con foco dentro, no avanza solo si
// el usuario pidio menos movimiento, y responde a deslizar en celular.
function useCarousel(count: number) {
  const enabled = count > 1
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)

  const goTo = (i: number) => setActive(((i % count) + count) % count)
  const next = () => goTo(active + 1)
  const prev = () => goTo(active - 1)

  useEffect(() => {
    if (!enabled || paused || !inView || reduceMotion) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % count), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [enabled, paused, inView, reduceMotion, active, count])

  const handlers = enabled
    ? {
        onMouseEnter: () => setPaused(true),
        onMouseLeave: () => setPaused(false),
        onFocus: () => setPaused(true),
        onBlur: () => setPaused(false),
        onTouchStart: (e: TouchEvent) => {
          touchX.current = e.touches[0].clientX
        },
        onTouchEnd: (e: TouchEvent) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(dx) > 50) {
            if (dx < 0) next()
            else prev()
          }
        },
      }
    : {}

  return { enabled, ref, active, goTo, next, prev, handlers }
}

function CarouselControls({
  count,
  active,
  onSelect,
  onPrev,
  onNext,
}: {
  count: number
  active: number
  onSelect: (i: number) => void
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={onPrev} aria-label="Foto anterior" className="band-carousel-arrow">
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div className="flex items-center">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Ver foto ${i + 1} de ${count}`}
            aria-current={i === active}
            className="group/dot p-1.5"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-foreground" : "w-1.5 bg-foreground/35 group-hover/dot:bg-foreground/70",
              )}
            />
          </button>
        ))}
      </div>
      <button type="button" onClick={onNext} aria-label="Foto siguiente" className="band-carousel-arrow">
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
