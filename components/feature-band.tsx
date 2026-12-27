"use client"

import { useRef, type CSSProperties, type ReactNode } from "react"
import { ArrowUpRight, Plus, X, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useBands } from "@/components/bands-provider"
import { useLanguage } from "@/components/language-provider"
import { TechLogoList } from "@/components/tech-badge"

/* ---------------------------------------------------------------
   Franja: cada item de la landing (proyecto, competencia, evento,
   investigacion). Cerrada es una fila con nombre, resultado y foto, para ver
   toda la seccion de un vistazo. Al tocarla, la misma fila crece hasta ser una
   portada a todo el ancho, con el contenido debajo.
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
  // Tamaño real de la foto en pixeles: la galeria lo usa para respetar su proporcion
  // y la portada, para avisar si no es horizontal
  width?: number
  height?: number
  // Encuadre dentro de la portada (object-position), p. ej. "center 80%" para subir la foto
  position?: string
  // Encuadre en la fila cerrada, que es mucho mas baja; sin esto usa position
  rowPosition?: string
  // Otra imagen para la fila cerrada (p. ej. una captura que abierta chocaria con el titulo)
  row?: { src: string; alt: string }
}

// Lo que se lee en la fila cerrada, sin abrirla
export interface BandGlance {
  // Resultado o rol
  text: string
  date?: string
  // Premios: se destacan con el color de acento
  award?: boolean
}

// Foto de galeria: el tamaño es obligatorio para acomodarla sin recortes
export type BandPhoto = BandImage & {
  width: number
  height: number
  // Etiqueta corta sobre la foto (p. ej. la edicion)
  caption?: string
  // Corta la fila antes de esta foto, para equilibrar galerias largas
  newRow?: boolean
}

export interface BandLink {
  url: string
  label: string
  // Opcional: los links genericos (p. ej. "Competencia") van solo con texto y la flecha
  icon?: LucideIcon
}

interface FeatureBandProps {
  // Ancla para compartir el item puntual (/#slug)
  id: string
  title: string
  // Nombre corto para la fila cerrada
  shortTitle?: string
  // Respeta las minusculas del nombre: en mayusculas "v0" se lee "VO"
  keepCase?: boolean
  glance: BandGlance
  // Los proyectos van mas altos que el resto, con una bajada
  size?: "default" | "large"
  teaser?: string
  // Tipo de item, arriba del titulo al abrirla (p. ej. "Beca de Investigación")
  kicker?: string
  icon: LucideIcon
  accent: BandAccent
  // Portada: una sola foto y siempre horizontal (la franja es apaisada)
  cover?: BandImage
  // Linea bajo el titulo: rol, fecha, lugar...
  meta?: ReactNode
  // Distintivo destacado bajo la linea de meta (p. ej. un puesto obtenido)
  badge?: ReactNode
  // Botones translucidos en la portada
  links?: BandLink[]
  // Columna principal
  children: ReactNode
  // Ficha lateral (stack, herramientas...)
  aside?: ReactNode
  // Fotos a todo el ancho, debajo de la columna principal y la ficha
  gallery?: ReactNode
}

// Los titulos van en mayusculas, pero CoNaIISI conserva siempre su escritura
function withBrandCase(text: string): ReactNode {
  return text.split(/(CoNaIISI)/).map((part, i) =>
    part === "CoNaIISI" ? (
      <span key={i} className="normal-case">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export function FeatureBand({
  id,
  title,
  shortTitle = title,
  keepCase,
  glance,
  size = "default",
  teaser,
  kicker,
  icon: Icon,
  accent,
  cover,
  meta,
  badge,
  links = [],
  children,
  aside,
  gallery,
}: FeatureBandProps) {
  const { t } = useLanguage()
  const { open, openBand, closeBand } = useBands()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const isOpen = open === id
  const panelId = `${id}-detalle`

  if (process.env.NODE_ENV !== "production" && cover?.width && cover.height && cover.height >= cover.width) {
    console.warn(`[FeatureBand] La portada de "${title}" no es horizontal (${cover.width}×${cover.height}).`)
  }

  const close = () => {
    closeBand()
    // El boton de cerrar desaparece: el foco vuelve al nombre de la fila
    toggleRef.current?.focus({ preventScroll: true })
  }

  return (
    <article
      id={id}
      data-band={id}
      data-open={isOpen}
      data-size={size}
      className="band scroll-mt-16"
      style={{ "--band-accent": `var(--${accent})` } as CSSProperties}
    >
      {/* Abierta es siempre oscura, para que el titulo se lea sobre cualquier foto */}
      <div className={cn("band-head", isOpen && "dark")}>
        <div className="band-media">
          {cover ? (
            <img
              src={(!isOpen && cover.row?.src) || cover.src}
              alt={(!isOpen && cover.row?.alt) || cover.alt}
              loading="lazy"
              style={{ objectPosition: isOpen ? cover.position : (cover.rowPosition ?? cover.position) }}
              className="h-full w-full object-cover"
            />
          ) : (
            <div aria-hidden="true" className="band-fallback h-full w-full">
              <Icon strokeWidth={1} className="absolute right-[8%] top-1/2 h-[130%] max-h-[26rem] w-auto -translate-y-1/2 -rotate-6 text-white/35" />
            </div>
          )}
        </div>

        <div className="container-wide band-text">
          {isOpen && kicker && <p className="mb-3 text-base font-medium text-primary">{kicker}</p>}

          <h3 className={cn("display band-title", isOpen && title.length > 60 && "band-title-long", keepCase && "normal-case")}>
              <button
                ref={toggleRef}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={isOpen ? close : () => openBand(id)}
                className="band-toggle"
              >
                {withBrandCase(isOpen ? title : shortTitle)}
              </button>
            </h3>

          {!isOpen && (
            <p className="band-glance">
              <span className={cn("font-semibold", glance.award ? "text-primary" : "text-foreground")}>{glance.text}</span>
              {glance.date && <span className="text-muted-foreground max-md:hidden">{glance.date}</span>}
            </p>
          )}
          {!isOpen && teaser && <p className="max-w-md text-muted-foreground max-md:hidden">{teaser}</p>}

          {isOpen && (
            <>
              {meta && (
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-base text-foreground/85">{meta}</div>
              )}
              {badge && <div className="mt-4">{badge}</div>}
              {links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="band-button">
                      {link.icon && <link.icon className="h-4 w-4" />}
                      {link.label}
                      <ArrowUpRight className="band-button-arrow h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {isOpen ? (
          <button type="button" onClick={close} className="band-button absolute right-4 top-4 z-10 md:right-8 md:top-6">
            <X aria-hidden="true" className="h-4 w-4" />
            {t("Cerrar", "Close")}
          </button>
        ) : (
          <Plus aria-hidden="true" className="band-plus" />
        )}
      </div>

      {/* Siempre en el HTML (buscadores), pero oculto hasta abrir la franja: las
          fotos de la galeria recien se descargan en ese momento */}
      <div id={panelId} hidden={!isOpen}>
        <div
          className={cn(
            "container-wide grid gap-10 pt-10 pb-10 xl:gap-x-16",
            aside && "lg:grid-cols-[minmax(0,1fr)_minmax(260px,340px)]",
          )}
        >
          <div className="min-w-0 space-y-8">{children}</div>
          {aside && <aside className="space-y-6">{aside}</aside>}
          {gallery && <div className="min-w-0 lg:col-span-full">{gallery}</div>}
        </div>
        <div className="container-wide pb-16">
          <button type="button" onClick={close} className="band-button">
            <X aria-hidden="true" className="h-4 w-4" />
            {t(`Cerrar ${shortTitle}`, `Close ${shortTitle}`)}
          </button>
        </div>
      </div>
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
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.text}
          className="flex items-start gap-3 border-t border-border py-4 text-base"
        >
          <item.icon aria-hidden="true" className={cn("mt-1 h-4 w-4 shrink-0", styles.text)} />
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
        <div key={stat.label} className="border-t border-border py-4">
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <span className={cn("display block text-5xl md:text-6xl", styles.text)}>{stat.value}</span>
            <span className="mt-1 block text-xs text-muted-foreground md:text-sm">{stat.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

/* Galeria justificada: cada fila ocupa todo el ancho, con la misma altura, y
   cada foto conserva su proporcion real (sin recortes ni celdas iguales).
   Funciona porque el ancho base y el crecimiento de cada foto son
   proporcionales a su ancho/alto, asi todas crecen igual en altura.
   --row-h es la altura de partida: define cuantas fotos entran por fila. */
export function BandGallery({ photos }: { photos: BandPhoto[] }) {
  if (photos.length === 0) return null
  const rows: BandPhoto[][] = []
  for (const photo of photos) {
    if (photo.newRow || rows.length === 0) rows.push([])
    rows[rows.length - 1].push(photo)
  }
  return (
    <div className="space-y-3 [--row-h:120px] md:[--row-h:220px]">
      {rows.map((row) => (
        <div key={row[0].src} className="flex flex-wrap gap-3">
          {row.map((photo) => {
            const ratio = photo.width / photo.height
            return (
              <a
                key={photo.src}
                href={photo.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group/photo relative block overflow-hidden rounded-lg"
                style={{ flexGrow: ratio, flexBasis: `calc(var(--row-h) * ${ratio})` }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-500 group-hover/photo:scale-105"
                />
                {photo.caption && (
                  <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                    {photo.caption}
                  </span>
                )}
              </a>
            )
          })}
        </div>
      ))}
    </div>
  )
}

// Bloque de la ficha lateral con titulo
export function BandAsideBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-border pt-4">
      <h4 className="mb-4 font-semibold">{title}</h4>
      {children}
    </div>
  )
}

// Stack de cada item: logos grandes con el nombre al pasar el mouse
export function BandTech({ items }: { items: string[] }) {
  return <TechLogoList items={items} />
}

export interface BandTopic {
  icon: LucideIcon
  label: string
}

// Temas de un trabajo: chips con icono y nombre a la vista. No usan BandTech porque
// los temas no tienen logo de marca y quedarian como texto suelto
export function BandTopics({ items, accent }: { items: BandTopic[]; accent: BandAccent }) {
  const styles = accentStyles[accent]
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((topic) => (
        <li
          key={topic.label}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground",
            styles.bg,
            styles.border,
          )}
        >
          <topic.icon aria-hidden="true" className={cn("h-4 w-4 shrink-0", styles.text)} />
          {topic.label}
        </li>
      ))}
    </ul>
  )
}
