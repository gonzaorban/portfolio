"use client"

import {
  CalendarDays,
  MapPin,
  Linkedin,
  Users,
  Mic,
  Handshake,
  Flag,
  Trophy,
  GraduationCap,
} from "lucide-react"
import {
  FeatureBand,
  SectionHeading,
  MetaDot,
  BandProse,
  BandHighlights,
  BandStats,
  BandGallery,
  accentStyles,
  type BandAccent,
  type BandHighlight,
  type BandImage,
  type BandPhoto,
  type BandLink,
  type BandStat,
} from "@/components/feature-band"

interface EventLink {
  url: string
  label: string
  kind: "linkedin" | "event"
}

interface CommunityEvent {
  // Ancla de la franja (/#slug)
  slug: string
  title: string
  role: string
  date: string
  location?: string
  locationUrl?: string
  // Un string es un parrafo; una lista se muestra como varios parrafos
  description: string | string[]
  stats?: BandStat[]
  // Portada de la franja (public/events): una sola foto y obligatoriamente horizontal
  cover: BandImage
  // Resto de las fotos: se acomodan abajo segun su tamaño real (width/height en pixeles)
  photos?: BandPhoto[]
  highlights?: BandHighlight[]
  icon: typeof Users
  accent: BandAccent
  links: EventLink[]
}

const events: CommunityEvent[] = [
  {
    slug: "ctf-conaiisi-2026",
    title: "CTF CoNaIISI 2026",
    role: "Co-organizador",
    date: "13/11/2026",
    location: "UTN FRRe · Resistencia, Chaco",
    locationUrl:
      "https://www.google.com/maps/search/?api=1&query=UTN+Facultad+Regional+Resistencia%2C+French+414%2C+Resistencia%2C+Chaco",
    description: [
      "Organizamos junto a un gran equipo una competencia CTF presencial en el marco del CoNaIISI (Congreso Nacional de Ingeniería Informática y Sistemas de Información).",
      "Fue nuestra primera vez organizando un evento así: muchas horas de trabajo y un enorme aprendizaje. Se sumaron desde personas sin experiencia previa en ciberseguridad hasta equipos de regionales de distintos puntos del país.",
    ],
    stats: [
      { value: "12", label: "desafíos web" },
      { value: "3 h", label: "de competencia" },
      { value: "30+", label: "equipos" },
      { value: "100+", label: "participantes" },
    ],
    cover: {
      src: "/events/ctf-conaiisi-2026-premiacion.jpg",
      alt: "Equipo organizador frente al público durante la premiación, con el ranking proyectado",
      width: 1600,
      height: 1200,
      // Se muestra la mitad de abajo de la foto: las personas suben y el techo queda fuera
      position: "center 92%",
    },
    photos: [
      {
        src: "/events/ctf-conaiisi-2026-publico.jpg",
        alt: "Selfie con el aula llena de participantes del CTF CoNaIISI 2026",
        width: 1600,
        height: 1200,
      },
      {
        src: "/events/ctf-conaiisi-2026-equipo.jpg",
        alt: "Equipo organizador del CTF CoNaIISI 2026 posando frente al pizarrón",
        width: 1200,
        height: 1600,
      },
      {
        src: "/events/ctf-conaiisi-2026-laboratorio.jpg",
        alt: "Equipos resolviendo los desafíos del CTF en un laboratorio de computadoras",
        width: 532,
        height: 440,
      },
      {
        src: "/events/ctf-conaiisi-2026-laboratorio-2.jpg",
        alt: "Participantes compitiendo en otro laboratorio de la facultad",
        width: 532,
        height: 440,
      },
      {
        src: "/events/ctf-conaiisi-2026-aula.jpg",
        alt: "Participantes con sus notebooks resolviendo desafíos en un aula",
        width: 532,
        height: 440,
      },
    ],
    highlights: [
      { icon: Trophy, text: "Entrega de premios a los primeros puestos y sorteo final" },
      {
        icon: Handshake,
        text: "Con el soporte de Germán Nicolás Parisi y GISSIC a través de su plataforma SoftwareSeguro",
      },
      { icon: GraduationCap, text: "Con la colaboración de la UTN FRRe y de Maria Jose Ojeda" },
    ],
    icon: Flag,
    accent: "highlight",
    links: [{ url: "https://lnkd.in/p/dGQcKc6p", label: "LinkedIn", kind: "linkedin" }],
  },
  {
    slug: "v0-meetup-resistencia",
    title: "v0 Meetup Resistencia",
    role: "Co-organizador",
    date: "28/03/2026",
    location: "Casa de las Culturas · Resistencia, Chaco",
    locationUrl: "https://maps.app.goo.gl/wne3rjieS7XVL6kr9",
    description: [
      "Organizamos junto a Alejo Rojas la primera Meetup de v0 by Vercel en Resistencia, con el respaldo oficial de Vercel, para profundizar sobre los desafíos actuales en IA y Ciberseguridad.",
      "Fue la tercera meetup de la comunidad y la primera en la que me sumé a la organización. Cerramos la jornada con un espacio de networking para seguir conectando a la comunidad tecnológica de la región.",
    ],
    stats: [
      { value: "300+", label: "asistentes" },
      { value: "450+", label: "inscriptos" },
      { value: "3.ª", label: "meetup de la comunidad" },
    ],
    cover: {
      src: "/events/v0-meetup-resistencia-apertura.jpg",
      alt: "Apertura de la v0 Meetup en el escenario, con el logo de v0 proyectado",
      width: 1280,
      height: 720,
      // Encuadre un poco hacia arriba para que entre el logo de v0 proyectado
      position: "center 25%",
    },
    photos: [
      {
        src: "/events/v0-meetup-resistencia-charla.jpg",
        alt: "Charla sobre gobierno de la ciberseguridad en la era de la IA vista desde el público",
        width: 1280,
        height: 853,
      },
      {
        src: "/events/v0-meetup-resistencia-publico.jpg",
        alt: "Sala de la Casa de las Culturas llena de asistentes durante la v0 Meetup",
        width: 1280,
        height: 720,
      },
    ],
    highlights: [
      { icon: Mic, text: "Charlas de Diego Bolatti y Gonzalo Ivan Zelinka sobre IA y Ciberseguridad" },
      { icon: Handshake, text: "Organizado con el apoyo del ICCTI Chaco y el equipo de Vercel" },
    ],
    icon: Users,
    accent: "primary",
    links: [{ url: "https://lnkd.in/p/dbJWaZGs", label: "LinkedIn", kind: "linkedin" }],
  },
]

// Icono de cada tipo de link (se muestran como botones en la portada)
const linkIcons: Record<EventLink["kind"], typeof Users | undefined> = {
  linkedin: Linkedin,
  // Link al evento: sin icono, la flecha ya indica que es externo
  event: undefined,
}

export function Events() {
  return (
    <section id="eventos" className="scroll-mt-20 pt-20">
      <SectionHeading icon={CalendarDays} title="Eventos" />

      {events.map((event, index) => {
        const links: BandLink[] = event.links.map((link) => ({
          url: link.url,
          label: link.label,
          icon: linkIcons[link.kind],
        }))

        return (
          <FeatureBand
            key={event.slug}
            id={event.slug}
            kicker="Evento"
            index={index}
            total={events.length}
            title={event.title}
            icon={event.icon}
            accent={event.accent}
            cover={event.cover}
            links={links}
            meta={
              <>
                <span className={`font-mono ${accentStyles[event.accent].text}`}>{event.role}</span>
                <MetaDot />
                <span>{event.date}</span>
                {event.location && (
                  <>
                    <MetaDot />
                    {event.locationUrl ? (
                      <a
                        href={event.locationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Ver ubicación en Google Maps"
                        className="inline-flex items-center gap-1.5 underline-offset-2 transition-colors hover:text-primary hover:underline"
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {event.location}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {event.location}
                      </span>
                    )}
                  </>
                )}
              </>
            }
          >
            {event.stats && <BandStats items={event.stats} accent={event.accent} />}
            <BandProse text={event.description} />
            {event.highlights && <BandHighlights items={event.highlights} accent={event.accent} />}
            {event.photos && <BandGallery photos={event.photos} />}
          </FeatureBand>
        )
      })}
    </section>
  )
}
