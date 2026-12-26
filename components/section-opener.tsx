import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionOpenerProps {
  title: string
  // Foto horizontal que presenta la seccion; el encuadre va en position
  image?: { src: string; position?: string }
  // Fondo propio en lugar de la foto (p. ej. los bytes de Ciberseguridad)
  background?: ReactNode
}

/* Apertura de seccion: foto a todo el ancho con el nombre gigante encima. Es
   siempre oscura, tambien en el tema claro: la clase "dark" redefine las
   variables de color solo adentro. */
export function SectionOpener({ title, image, background }: SectionOpenerProps) {
  return (
    <header className="dark section-opener">
      {/* Decorativa: la misma foto, con su descripcion, esta dentro de una franja */}
      {image && (
        <img src={image.src} alt="" loading="lazy" style={{ objectPosition: image.position }} className="section-opener-img" />
      )}
      {background}
      <div className="container-wide pointer-events-none relative z-10 pb-7 md:pb-9">
        <h2 className={cn("display section-title", title.length === 14 && "section-title-wide", title.length > 14 && "section-title-long")}>{title}</h2>
      </div>
    </header>
  )
}

// Titulo de las secciones sin foto (Certificaciones, Stack, Contacto)
export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="display mb-8 text-5xl sm:text-7xl md:mb-10 lg:text-8xl">{children}</h2>
}
