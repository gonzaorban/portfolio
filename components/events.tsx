"use client"

import {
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
  MetaDot,
  BandProse,
  BandHighlights,
  BandStats,
  BandGallery,
  accentStyles,
  type BandAccent,
  type BandGlance,
  type BandHighlight,
  type BandImage,
  type BandPhoto,
  type BandLink,
  type BandStat,
} from "@/components/feature-band"
import { SectionOpener } from "@/components/section-opener"
import { useLanguage, type Translate } from "@/components/language-provider"

interface EventLink {
  url: string
  label: string
  kind: "linkedin" | "event"
}

interface CommunityEvent {
  // Ancla de la franja (/#slug)
  slug: string
  title: string
  // Fila cerrada: nombre corto (si el titulo es largo) y lo que se lee al lado
  shortTitle?: string
  keepCase?: boolean
  glance: BandGlance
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

const getEvents = (t: Translate): CommunityEvent[] => [
  {
    slug: "ctf-conaiisi-2026",
    shortTitle: "CTF CoNaIISI",
    glance: { text: t("Co-organizador", "Co-organizer"), date: t("nov 2026", "Nov 2026") },
    title: "CTF CoNaIISI 2026",
    role: t("Co-organizador", "Co-organizer"),
    date: t("13 de noviembre de 2026", "November 13, 2026"),
    location: "UTN FRRe · Resistencia, Chaco",
    locationUrl:
      "https://www.google.com/maps/search/?api=1&query=UTN+Facultad+Regional+Resistencia%2C+French+414%2C+Resistencia%2C+Chaco",
    description: [
      t(
        "Organizamos junto a un gran equipo una competencia CTF presencial en el marco del CoNaIISI (Congreso Nacional de Ingeniería Informática y Sistemas de Información).",
        "Together with a great team, we organized an on-site CTF competition as part of CoNaIISI (National Conference on Computer and Information Systems Engineering).",
      ),
      t(
        "Fue nuestra primera vez organizando un evento así: muchas horas de trabajo y un enorme aprendizaje. Se sumaron desde personas sin experiencia previa en ciberseguridad hasta equipos de regionales de distintos puntos del país.",
        "It was our first time organizing an event like this: many hours of work and a huge learning experience. Participants ranged from people with no previous cybersecurity experience to teams from UTN regional faculties across the country.",
      ),
    ],
    stats: [
      { value: "12", label: t("desafíos web", "web challenges") },
      { value: "3 h", label: t("de competencia", "of competition") },
      { value: "30+", label: t("equipos", "teams") },
      { value: "100+", label: t("participantes", "participants") },
    ],
    cover: {
      src: "/events/ctf-conaiisi-2026-premiacion.jpg",
      alt: t("Equipo organizador frente al público durante la premiación, con el ranking proyectado", "Organizing team in front of the audience during the awards ceremony, with the ranking on screen"),
      width: 1600,
      height: 1200,
      // Se muestra la mitad de abajo de la foto: las personas suben y el techo queda fuera
      position: "center 92%",
      rowPosition: "center 68%",
    },
    photos: [
      {
        src: "/events/ctf-conaiisi-2026-publico.jpg",
        alt: t("Selfie con el aula llena de participantes del CTF CoNaIISI 2026", "Selfie with a classroom full of CTF CoNaIISI 2026 participants"),
        width: 1600,
        height: 1200,
      },
      {
        src: "/events/ctf-conaiisi-2026-equipo.jpg",
        alt: t("Equipo organizador del CTF CoNaIISI 2026 posando frente al pizarrón", "CTF CoNaIISI 2026 organizing team posing in front of the board"),
        width: 1200,
        height: 1600,
      },
      {
        src: "/events/ctf-conaiisi-2026-laboratorio.jpg",
        alt: t("Equipos resolviendo los desafíos del CTF en un laboratorio de computadoras", "Teams solving the CTF challenges in a computer lab"),
        width: 532,
        height: 440,
      },
      {
        src: "/events/ctf-conaiisi-2026-laboratorio-2.jpg",
        alt: t("Participantes compitiendo en otro laboratorio de la facultad", "Participants competing in another lab on campus"),
        width: 532,
        height: 440,
      },
      {
        src: "/events/ctf-conaiisi-2026-aula.jpg",
        alt: t("Participantes con sus notebooks resolviendo desafíos en un aula", "Participants solving challenges on their laptops in a classroom"),
        width: 532,
        height: 440,
      },
    ],
    highlights: [
      { icon: Trophy, text: t("Entrega de premios a los primeros puestos y sorteo final", "Awards for the top teams and a closing raffle") },
      {
        icon: Handshake,
        text: t(
          "Con el soporte de Germán Nicolás Parisi y GISSIC a través de su plataforma SoftwareSeguro",
          "With the support of Germán Nicolás Parisi and GISSIC through their SoftwareSeguro platform",
        ),
      },
      { icon: GraduationCap, text: t("Con la colaboración de la UTN FRRe y de Maria Jose Ojeda", "In collaboration with UTN FRRe and Maria Jose Ojeda") },
    ],
    icon: Flag,
    accent: "highlight",
    links: [{ url: "https://lnkd.in/p/dGQcKc6p", label: "LinkedIn", kind: "linkedin" }],
  },
  {
    slug: "v0-meetup-resistencia",
    shortTitle: "v0 Meetup",
    keepCase: true,
    glance: { text: t("Co-organizador", "Co-organizer"), date: t("mar 2026", "Mar 2026") },
    title: "v0 Meetup Resistencia",
    role: t("Co-organizador", "Co-organizer"),
    date: t("28 de marzo de 2026", "March 28, 2026"),
    location: "Casa de las Culturas · Resistencia, Chaco",
    locationUrl: "https://maps.app.goo.gl/wne3rjieS7XVL6kr9",
    description: [
      t(
        "Organizamos junto a Alejo Rojas la primera Meetup de v0 by Vercel en Resistencia, con el respaldo oficial de Vercel, para profundizar sobre los desafíos actuales en IA y Ciberseguridad.",
        "Together with Alejo Rojas, we organized the first v0 by Vercel Meetup in Resistencia, officially backed by Vercel, to take a deeper look at the current challenges in AI and Cybersecurity.",
      ),
      t(
        "Fue la tercera meetup de la comunidad y la primera en la que me sumé a la organización. Cerramos la jornada con un espacio de networking para seguir conectando a la comunidad tecnológica de la región.",
        "It was the community's third meetup and the first one I helped organize. We closed the day with a networking session to keep connecting the region's tech community.",
      ),
    ],
    stats: [
      { value: "300+", label: t("asistentes", "attendees") },
      { value: "450+", label: t("inscriptos", "registrations") },
      { value: t("3.ª", "3rd"), label: t("meetup de la comunidad", "community meetup") },
    ],
    cover: {
      src: "/events/v0-meetup-resistencia-apertura.jpg",
      alt: t("Apertura de la v0 Meetup en el escenario, con el logo de v0 proyectado", "Opening of the v0 Meetup on stage, with the v0 logo on screen"),
      width: 1280,
      height: 720,
      // Sube a las tres personas del escenario para que el titulo no las tape
      position: "center 62%",
      rowPosition: "center 48%",
    },
    photos: [
      {
        src: "/events/v0-meetup-resistencia-grupo.jpg",
        alt: t("Foto grupal en el hall de la Casa de las Culturas al cierre de la v0 Meetup", "Group photo in the Casa de las Culturas hall at the end of the v0 Meetup"),
        width: 1600,
        height: 1066,
      },
      {
        src: "/events/v0-meetup-resistencia-publico.jpg",
        alt: t("Sala de la Casa de las Culturas llena de asistentes durante la v0 Meetup", "Casa de las Culturas hall full of attendees during the v0 Meetup"),
        width: 1280,
        height: 720,
      },
      {
        src: "/events/v0-meetup-resistencia-charla.jpg",
        alt: t("Charla sobre gobierno de la ciberseguridad en la era de la IA vista desde el público", "Talk on cybersecurity governance in the AI era, seen from the audience"),
        width: 1280,
        height: 853,
        newRow: true,
      },
      {
        src: "/events/v0-meetup-resistencia-sala.jpg",
        alt: t("Escenario de la Casa de las Culturas visto desde la platea alta durante una charla", "Casa de las Culturas stage seen from the balcony during a talk"),
        width: 1546,
        height: 1159,
      },
      {
        src: "/events/v0-meetup-resistencia-cierre.jpg",
        alt: t("Gonzalo Orban junto a otro participante en el networking de la v0 Meetup", "Gonzalo Orban with another participant during the v0 Meetup networking session"),
        width: 1600,
        height: 1200,
      },
    ],
    highlights: [
      { icon: Mic, text: t("Charlas de Diego Bolatti y Gonzalo Ivan Zelinka sobre IA y Ciberseguridad", "Talks by Diego Bolatti and Gonzalo Ivan Zelinka on AI and Cybersecurity") },
      { icon: Handshake, text: t("Organizado con el apoyo del ICCTI Chaco y el equipo de Vercel", "Organized with the support of ICCTI Chaco and the Vercel team") },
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
  const { t } = useLanguage()
  const events = getEvents(t)

  return (
    <section id="eventos" className="scroll-mt-14 pt-24 md:pt-32">
      <SectionOpener
        title={t("Eventos", "Events")}
        image={{ src: "/events/v0-meetup-resistencia-publico.jpg", position: "center 60%" }}
      />

      {events.map((event) => {
        const links: BandLink[] = event.links.map((link) => ({
          url: link.url,
          label: link.label,
          icon: linkIcons[link.kind],
        }))

        return (
          <FeatureBand
            key={event.slug}
            id={event.slug}
            title={event.title}
            shortTitle={event.shortTitle}
            keepCase={event.keepCase}
            glance={event.glance}
            icon={event.icon}
            accent={event.accent}
            cover={event.cover}
            gallery={event.photos && <BandGallery photos={event.photos} />}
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
                        title={t("Ver ubicación en Google Maps", "View location on Google Maps")}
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
          </FeatureBand>
        )
      })}
    </section>
  )
}
