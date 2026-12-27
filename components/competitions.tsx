"use client"

import { Fragment } from "react"
import {
  Trophy,
  Lightbulb,
  Medal,
  FileCode,
  CheckCircle2,
  Scooter,
  Route,
  Github,
  Linkedin,
  PlayCircle,
  Newspaper,
  MonitorSmartphone,
  Shield,
  UserRound,
  Flag,
  Target,
  Users,
  Atom,
  GraduationCap,
  ShieldCheck,
  Swords,
  Eye,
  LifeBuoy,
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

interface CompetitionLink {
  url: string
  label: string
  kind: "repo" | "linkedin" | "video" | "press" | "prototype" | "icpc" | "event"
}

interface Rank {
  position: number
  total: number
}

// Una fila por edicion; la publicacion de LinkedIn de ese anio va en su fila
interface EditionResult {
  edition: string
  regional: Rank
  national: Rank
  linkedinUrl?: string
  // Solo si el equipo cambio entre ediciones; si fue el mismo, va en la descripcion
  teammates?: string
}

interface Competition {
  // Ancla de la franja (/#slug)
  slug: string
  title: string
  // Fila cerrada: nombre corto (si el titulo es largo) y lo que se lee al lado
  shortTitle?: string
  glance: BandGlance
  role?: string
  context?: string
  placement?: string
  // Un string es un parrafo; una lista se muestra como varios parrafos
  description: string | string[]
  results?: EditionResult[]
  highlights?: BandHighlight[]
  // Solo tecnologias; las competencias sin stack propio no lo llevan
  tech?: string[]
  // Titulo de esa lista; por defecto "Tecnologías"
  techLabel?: string
  icon: typeof Trophy
  accent: BandAccent
  // Portada de la franja; sin imagen se genera un fondo con el acento y el icono
  cover?: BandImage
  // Resto de las fotos: se acomodan abajo segun su tamaño real (width/height en pixeles)
  photos?: BandPhoto[]
  links: CompetitionLink[]
}

// Ordenadas por relevancia, no por fecha: primero los mejores resultados y las mas conocidas
const getCompetitions = (t: Translate): Competition[] => [
  {
    slug: "quantum-jam-2026",
    shortTitle: "Quantum Jam",
    glance: { text: t("1.er puesto", "1st place"), date: t("nov 2026", "Nov 2026"), award: true },
    title: "Quantum Jam 2026",
    context: t("21 de noviembre de 2026 · Buenos Aires", "November 21, 2026 · Buenos Aires"),
    placement: t("1.er puesto", "1st place"),
    description: [
      t(
        "Hackathon de computación cuántica organizada por ITBA Computer Society, como parte de la jornada global impulsada por IBM. Competí junto a Augusto Bautista Dor, Alejo Rojas y Jerónimo Zapata.",
        "Quantum computing hackathon organized by ITBA Computer Society as part of the global event promoted by IBM. I competed with Augusto Bautista Dor, Alejo Rojas and Jerónimo Zapata.",
      ),
      t(
        "En 8 horas usamos Qiskit y una computadora cuántica simulada para calcular la energía de una molécula a medida que se separan sus átomos, buscando más precisión que los métodos tradicionales justo en la zona donde fallan.",
        "In 8 hours we used Qiskit and a simulated quantum computer to calculate the energy of a molecule as its atoms move apart, aiming for more accuracy than traditional methods precisely in the region where they fail.",
      ),
    ],
    highlights: [
      { icon: Trophy, text: t("Primer puesto entre más de 20 equipos", "First place among more than 20 teams") },
      {
        icon: GraduationCap,
        text: t(
          "Preparación en el Qiskit Fall Fest: construcción y ejecución de circuitos cuánticos",
          "Training at the Qiskit Fall Fest: building and running quantum circuits",
        ),
      },
    ],
    tech: ["Qiskit"],
    icon: Atom,
    accent: "highlight",
    // Recorte horizontal de la foto original, que es vertical
    cover: {
      src: "/competitions/quantum-jam-2026-ganadores.jpg",
      alt: t(
        "Premiación de la Quantum Jam 2026: el equipo recibe sus premios frente a una pantalla que dice \"Los ganadores\"",
        "Quantum Jam 2026 awards ceremony: the team receives its prizes in front of a screen that reads \"Los ganadores\" (The winners)",
      ),
      width: 1200,
      height: 800,
      // Deja la pantalla y las caras por encima del titulo
      position: "center 15%",
    },
    photos: [
      {
        src: "/competitions/quantum-jam-2026-participantes.jpg",
        alt: t(
          "Foto grupal de participantes y organizadores de la Quantum Jam 2026 con banderas de IEEE Computer Society",
          "Group photo of Quantum Jam 2026 participants and organizers holding IEEE Computer Society flags",
        ),
        width: 1600,
        height: 1200,
      },
      {
        src: "/competitions/quantum-jam-2026-equipo.jpg",
        alt: t(
          "Los cuatro integrantes del equipo junto al banner de la Quantum Jam 2026",
          "The four team members next to the Quantum Jam 2026 banner",
        ),
        width: 960,
        height: 1280,
      },
      {
        src: "/competitions/quantum-jam-2026-trabajo.jpg",
        alt: t(
          "Selfie del equipo en la mesa de trabajo durante la hackathon",
          "Team selfie at their work table during the hackathon",
        ),
        width: 1280,
        height: 960,
      },
    ],
    links: [
      {
        url: "https://tn.com.ar/tecno/novedades/2026/11/29/cuatro-estudiantes-de-chaco-ganaron-una-competencia-de-computacion-cuantica/",
        label: t("Nota en TN", "TN article (Spanish)"),
        kind: "press",
      },
      // Lista con las entrevistas al equipo
      {
        url: "https://www.youtube.com/playlist?list=PLd2K6o_isbRA",
        label: t("Entrevistas", "Interviews (Spanish)"),
        kind: "video",
      },
      { url: "https://lnkd.in/p/dNPvJWke", label: "LinkedIn", kind: "linkedin" },
    ],
  },
  {
    slug: "picanthon-2026",
    shortTitle: "Picanthon",
    glance: { text: t("2.º puesto", "2nd place"), date: t("dic 2026", "Dec 2026"), award: true },
    title: "Picanthon 2026",
    context: t("12 de diciembre de 2026 · Buenos Aires", "December 12, 2026 · Buenos Aires"),
    placement: t("2.º puesto", "2nd place"),
    description: [
      t(
        "Hackathon presencial de ciberseguridad organizada por Picante, con formato de \"CTF invertido\": construir una aplicación, defenderla mientras la atacan, corregirla y presentarla. Competí junto a Juan Ignacio Rodríguez Leiva y Gastón Lovera.",
        "In-person cybersecurity hackathon organized by Picante, with a \"reverse CTF\" format: build an application, defend it while it is under attack, fix it and present it. I competed with Juan Ignacio Rodríguez Leiva and Gastón Lovera.",
      ),
      t(
        "En 2 horas construimos un e-commerce con 10 funciones obligatorias. Durante las 3 horas en que el equipo de Faraday lo atacó en producción, revisamos los logs y corregimos en paralelo; cuando llegó la auditoría, varios hallazgos ya estaban resueltos.",
        "In 2 hours we built an e-commerce site with 10 mandatory features. During the 3 hours in which the Faraday team attacked it in production, we monitored the logs and shipped fixes in parallel; by the time the audit arrived, several findings were already resolved.",
      ),
    ],
    highlights: [
      {
        icon: ShieldCheck,
        text: t(
          "Controles del OWASP Top 10, transacciones atómicas para el stock y pasarela de pago simulada",
          "OWASP Top 10 controls, atomic stock transactions and a simulated payment gateway",
        ),
      },
      {
        icon: Swords,
        text: t(
          "Corrección de vulnerabilidades en producción, con el ataque en curso",
          "Vulnerability fixes in production while the attack was under way",
        ),
      },
    ],
    tech: ["Django", "PostgreSQL", "Redis", "Docker"],
    icon: ShieldCheck,
    accent: "accent",
    cover: {
      src: "/competitions/picanthon-2026-premiacion.jpg",
      alt: t("El equipo Big Brain recibe el premio al segundo puesto", "Team Big Brain receiving the second place prize"),
      width: 1190,
      height: 708,
      // Deja las caras por encima del titulo
      position: "center top",
      rowPosition: "center 16%",
    },
    photos: [
      {
        src: "/competitions/picanthon-2026-equipo.jpg",
        alt: t(
          "Los tres integrantes del equipo Big Brain, dos de ellos con la remera de Picanthon",
          "The three members of team Big Brain, two of them wearing the Picanthon T-shirt",
        ),
        width: 1717,
        height: 1313,
      },
      {
        src: "/competitions/picanthon-2026-pitch.jpg",
        alt: t("El equipo presenta su solución en el pitch final", "The team presenting its solution in the final pitch"),
        width: 1170,
        height: 729,
      },
      {
        src: "/competitions/picanthon-2026-trabajo.jpg",
        alt: t("Selfie del equipo en su mesa de trabajo durante la hackathon", "Team selfie at their work table during the hackathon"),
        width: 1600,
        height: 921,
        newRow: true,
      },
      {
        src: "/competitions/picanthon-2026-concentrados.jpg",
        alt: t("Dos integrantes del equipo concentrados frente a sus computadoras", "Two team members focused on their computers"),
        width: 1600,
        height: 1333,
      },
    ],
    links: [
      { url: "https://picanthon-cyber.vercel.app/", label: t("Competencia", "Competition"), kind: "event" },
      { url: "https://github.com/Big-Brain-Oficial/Picanthon", label: t("Repositorio", "Repository"), kind: "repo" },
      { url: "https://lnkd.in/p/d_Dm3Gf2", label: "LinkedIn", kind: "linkedin" },
    ],
  },
  {
    slug: "ship-ba-2026",
    shortTitle: "Ship BA",
    glance: { text: t("Producto en 8 horas", "Product in 8 hours"), date: t("dic 2026", "Dec 2026") },
    title: "Ship BA 2026",
    context: t("13 de diciembre de 2026 · Buenos Aires", "December 13, 2026 · Buenos Aires"),
    description: [
      t(
        "Hackathon presencial con 8 horas para construir un producto que funcionara y 90 segundos para presentarlo en un pitch.",
        "In-person hackathon with 8 hours to build a working product and 90 seconds to pitch it.",
      ),
      t(
        "Junto a Tobias Orban, Juan Ignacio Rodríguez Leiva y Gastón Lovera hicimos un software para que una persona con ELA avanzada pueda conversar usando solo los ojos. El sistema escucha la pregunta y una IA, con el contexto de la persona, le sugiere dos respuestas; la elegida se reproduce en voz alta. Solo necesita una notebook con cámara, micrófono y parlantes.",
        "Together with Tobias Orban, Juan Ignacio Rodríguez Leiva and Gastón Lovera, we built software that lets a person with advanced ALS hold a conversation using only their eyes. The system listens to the question and an AI, with context about the person, suggests two answers; the chosen one is read aloud. All it needs is a laptop with a camera, microphone and speakers.",
      ),
    ],
    highlights: [
      {
        icon: Eye,
        text: t(
          "Control con la mirada: a un lado para elegir, hacia arriba para pedir otras opciones y un parpadeo largo para confirmar",
          "Eye control: look to one side to choose, look up to get other options and use a long blink to confirm",
        ),
      },
      {
        icon: LifeBuoy,
        text: t("Gesto para pedir ayuda que funciona incluso sin internet", "Gesture to ask for help that works even without internet"),
      },
    ],
    icon: Eye,
    accent: "highlight",
    cover: {
      src: "/competitions/ship-ba-2026-pitch.jpg",
      alt: t(
        "Gonzalo Orban presenta el proyecto con un micrófono en el pitch de Ship BA 2026",
        "Gonzalo Orban presenting the project with a microphone at the Ship BA 2026 pitch",
      ),
      width: 2000,
      height: 1123,
      // En celular corre el encuadre hacia quien presenta; en escritorio sube la cara
      position: "35% 70%",
      rowPosition: "center 36%",
    },
    photos: [
      {
        src: "/competitions/ship-ba-2026-equipo.jpg",
        alt: t(
          "Los cuatro integrantes del equipo al cierre de la hackathon",
          "The four team members at the end of the hackathon",
        ),
        width: 1600,
        height: 900,
      },
      {
        src: "/competitions/ship-ba-2026-publico.jpg",
        alt: t(
          "El equipo presenta el proyecto ante el público, con la frase \"Necesito ayuda, vení por favor\" en la pantalla",
          "The team presenting the project to the audience, with the sentence \"Necesito ayuda, vení por favor\" (I need help, please come) on the screen",
        ),
        width: 1600,
        height: 900,
      },
      {
        src: "/competitions/ship-ba-2026-trabajo.jpg",
        alt: t(
          "Tres integrantes del equipo trabajando en sus computadoras",
          "Three team members working on their computers",
        ),
        width: 1600,
        height: 898,
        newRow: true,
      },
      {
        src: "/competitions/ship-ba-2026-ideas.jpg",
        alt: t(
          "El equipo discute ideas alrededor de la mesa de trabajo",
          "The team discussing ideas around the work table",
        ),
        width: 1600,
        height: 898,
      },
    ],
    links: [
      { url: "https://www.shipba.dev", label: t("Competencia", "Competition"), kind: "event" },
      { url: "https://lnkd.in/p/dcJnkE-B", label: "LinkedIn", kind: "linkedin" },
    ],
  },
  {
    slug: "hacklab",
    glance: { text: t("2.º regional, 5.º nacional", "2nd regional, 5th national"), date: "2025, 2026", award: true },
    title: "HackLab",
    role: "CTF Player",
    context: "2025 · 2026",
    description: [
      t(
        "Competencia de ciberseguridad tipo Capture The Flag (CTF), donde equipos de Argentina y México ponen a prueba sus conocimientos resolviendo desafíos reales en un entorno seguro.",
        "Capture The Flag (CTF) cybersecurity competition where teams from Argentina and Mexico put their knowledge to the test by solving real challenges in a safe environment.",
      ),
      t(
        "Durante 32 horas analizamos sistemas, explotamos vulnerabilidades, investigamos incidentes y resolvimos problemas de distintas áreas de la seguridad informática. Categorías: Seguridad Web, Linux, Mobile, Criptografía, Forense, Reverse Engineering, Redes y Blockchain.",
        "Over 32 hours we analyzed systems, exploited vulnerabilities, investigated incidents and solved problems from different areas of information security. Categories: Web Security, Linux, Mobile, Cryptography, Forensics, Reverse Engineering, Networking and Blockchain.",
      ),
    ],
    results: [
      {
        edition: "2026",
        regional: { position: 2, total: 22 },
        national: { position: 5, total: 115 },
        linkedinUrl: "https://lnkd.in/p/dmHdpS5Q",
        teammates: t("Jerónimo Zapata y Gastón Lovera", "Jerónimo Zapata and Gastón Lovera"),
      },
      {
        edition: "2025",
        regional: { position: 9, total: 13 },
        national: { position: 28, total: 74 },
        linkedinUrl: "https://www.linkedin.com/posts/gonzaorban_hacklab-2025-competencia-nacional-de-activity-7382128483705200640-kd0p",
        teammates: t("Josefina Gorrochategui y Celina Sotelo", "Josefina Gorrochategui and Celina Sotelo"),
      },
    ],
    icon: Shield,
    accent: "primary",
    // Los DNI de los certificados estan tapados en el archivo: no reemplazar por la foto original
    cover: {
      src: "/competitions/hacklab-premiacion.jpg",
      alt: t(
        "Premiación de HackLab en la UTN FRRe: los tres integrantes del equipo con sus certificados, junto a autoridades",
        "HackLab awards ceremony at UTN FRRe: the three team members holding their certificates, alongside officials",
      ),
      width: 2000,
      height: 1333,
      position: "center 25%",
    },
    photos: [
      {
        src: "/competitions/hacklab-en-casa.jpg",
        alt: t(
          "Selfie de dos integrantes del equipo frente a sus computadoras durante la competencia",
          "Selfie of two team members at their computers during the competition",
        ),
        width: 1600,
        height: 1200,
      },
      {
        src: "/competitions/hacklab-videollamada.jpg",
        alt: t(
          "Los tres integrantes del equipo en una videollamada",
          "The three team members on a video call",
        ),
        width: 1437,
        height: 836,
      },
    ],
    links: [],
  },
  {
    slug: "icpc-tap",
    glance: { text: t("5.º regional", "5th regional"), date: "2025, 2026" },
    title: "ICPC - TAP",
    role: "Competitive Programmer",
    context: "2025 · 2026",
    description: t(
      "Soluciones y entrenamiento para competencias de programación ICPC y TAP. Competí los dos años junto a Jerónimo Zapata y Gastón Lovera.",
      "Solutions and training for the ICPC and TAP programming contests. I competed both years with Jerónimo Zapata and Gastón Lovera.",
    ),
    results: [
      {
        edition: "2026",
        regional: { position: 5, total: 21 },
        national: { position: 72, total: 186 },
        linkedinUrl: "https://www.linkedin.com/posts/gonzaorban_icpc-tap-2026-por-segundo-a%C3%B1o-consecutivo-activity-7500567116048252929-UU3n",
      },
      {
        edition: "2025",
        regional: { position: 6, total: 13 },
        national: { position: 95, total: 184 },
        linkedinUrl: "https://www.linkedin.com/posts/gonzaorban_icpc-argentina-2025-icpc-international-activity-7365448215111884801-3Vx6",
      },
    ],
    highlights: [
      { icon: FileCode, text: t("Algoritmos y estructuras de datos avanzadas", "Advanced algorithms and data structures") },
      { icon: CheckCircle2, text: t("Problemas de competencias oficiales", "Problems from official contests") },
    ],
    tech: ["Python"],
    icon: Trophy,
    accent: "highlight",
    cover: {
      src: "/competitions/icpc-tap-santa-fe-participantes.jpg",
      alt: t(
        "Foto grupal de participantes de la competencia en el auditorio de la UTN Santa Fe",
        "Group photo of contest participants in the UTN Santa Fe auditorium",
      ),
      width: 1170,
      height: 581,
      // Deja a la vista el cartel de la sede, que esta arriba de todo
      position: "center top",
      rowPosition: "center 62%",
    },
    photos: [
      {
        src: "/competitions/icpc-tap-2026.jpg",
        alt: t(
          "Los tres integrantes del equipo Big Brain en su puesto durante el Torneo Argentino de Programación 2026",
          "The three members of team Big Brain at their station during the 2026 Argentine Programming Tournament",
        ),
        width: 1200,
        height: 1600,
        caption: "TAP 2026",
      },
      {
        src: "/competitions/icpc-tap-2025.jpg",
        alt: t(
          "Los tres integrantes del equipo Big Brain en su puesto durante el Torneo Argentino de Programación 2025",
          "The three members of team Big Brain at their station during the 2025 Argentine Programming Tournament",
        ),
        width: 1200,
        height: 1600,
        caption: "TAP 2025",
      },
      {
        src: "/competitions/icpc-tap-laboratorio.jpg",
        alt: t(
          "Foto grupal de los participantes saludando en el laboratorio de computación",
          "Group photo of the participants waving in the computer lab",
        ),
        width: 1600,
        height: 800,
      },
      {
        src: "/competitions/icpc-tap-santa-fe-aula.jpg",
        alt: t(
          "Foto grupal en un aula, con los logos de ICPC y UTN Santa Fe y el texto \"Argentina 2026\"",
          "Group photo in a classroom, with the ICPC and UTN Santa Fe logos and the text \"Argentina 2026\"",
        ),
        width: 1080,
        height: 1350,
        newRow: true,
      },
      {
        src: "/competitions/icpc-tap-regional-banners.jpg",
        alt: t(
          "Banners de la UTN Santa Fe y de la Regional Latinoamericana de ICPC",
          "UTN Santa Fe and ICPC Latin American Regional banners",
        ),
        width: 1500,
        height: 1500,
      },
      {
        src: "/competitions/icpc-tap-utn.jpg",
        alt: t(
          "Foto grupal frente al logo de la UTN",
          "Group photo in front of the UTN logo",
        ),
        width: 1500,
        height: 1050,
      },
    ],
    links: [
      { url: "https://github.com/gonzaorban/TAP", label: t("Ver Repositorio", "View Repository"), kind: "repo" },
      { url: "https://icpc.global/ICPCID/X4SWHQVP5DRB", label: t("Perfil", "Profile"), kind: "icpc" },
    ],
  },
  {
    slug: "rally-innovacion",
    shortTitle: t("Rally de Innovación", "Innovation Rally"),
    glance: { text: t("2.º en Impacto Social", "2nd in Social Impact"), date: t("oct 2026", "Oct 2026"), award: true },
    title: t("Rally Latinoamericano de Innovación", "Latin American Innovation Rally"),
    context: t("16 y 17 de octubre de 2026", "October 16 and 17, 2026"),
    placement: t("2.º puesto · Impacto Social · Sede UTN FRRe", "2nd place · Social Impact · UTN FRRe Site"),
    description:
      t(
        "En 28 horas diseñamos una solución para las veredas en mal estado que limitan la movilidad de muchas personas, sin fabricar hardware nuevo.",
        "In 28 hours we designed a solution for the damaged sidewalks that limit many people's mobility, without manufacturing new hardware.",
      ),
    highlights: [
      {
        icon: Scooter,
        text: t(
          "Caminante: reúne una base triangular rígida, tres apoyos y equipos reutilizados. Los celulares de la base registran movimiento; las cámaras superiores aportan contexto visual",
          "Caminante: combines a rigid triangular base, three supports and reused devices. The phones on the base record movement; the upper cameras provide visual context",
        ),
      },
      {
        icon: Route,
        text: t(
          "Caminito: con esos datos, guía a personas con movilidad reducida o discapacidad visual por rutas accesibles, avisa de obstáculos y aporta evidencia al municipio para priorizar reparaciones",
          "Caminito: uses that data to guide people with reduced mobility or visual impairments along accessible routes, warns about obstacles and gives the city evidence to prioritize repairs",
        ),
      },
    ],
    icon: Lightbulb,
    accent: "accent",
    // Recorte horizontal de la foto original, que es cuadrada
    cover: {
      src: "/competitions/rally-innovacion-premiacion.jpg",
      alt: t(
        "Premiación del Rally en la UTN FRRe: el equipo recibe el cheque del segundo puesto junto a autoridades",
        "Rally awards ceremony at UTN FRRe: the team receives the second place check alongside officials",
      ),
      width: 1280,
      height: 650,
      // Deja las caras por encima del titulo
      position: "center top",
    },
    photos: [
      {
        src: "/competitions/rally-innovacion-equipo.jpg",
        alt: t(
          "El equipo Big Brain con el cheque del segundo puesto en la categoría Impacto Social",
          "Team Big Brain with the second place check in the Social Impact category",
        ),
        width: 1500,
        height: 1000,
      },
      {
        src: "/competitions/rally-innovacion-caminito.jpg",
        alt: t(
          "Logo de Caminito: una persona con bastón dentro de la C, una vereda con baldosas podotáctiles y un marcador de mapa",
          "Caminito logo: a person with a cane inside the C, a sidewalk with tactile paving and a map pin",
        ),
        width: 1600,
        height: 900,
      },
      {
        src: "/competitions/rally-innovacion-trabajo.jpg",
        alt: t(
          "Selfie del equipo trabajando, con el prototipo en la pantalla del fondo",
          "Team selfie while working, with the prototype on the screen in the background",
        ),
        width: 1280,
        height: 960,
        newRow: true,
      },
      {
        src: "/competitions/rally-innovacion-reunion.jpg",
        alt: t(
          "El equipo reunido alrededor de una mesa de trabajo",
          "The team gathered around a work table",
        ),
        width: 1600,
        height: 840,
      },
    ],
    links: [
      { url: "https://youtu.be/nzMUxgbWwb0", label: "Video", kind: "video" },
      { url: "https://caminito.vercel.app/", label: t("Prototipo", "Prototype"), kind: "prototype" },
      { url: "https://lnkd.in/p/dUqE2YZ3", label: "LinkedIn", kind: "linkedin" },
    ],
  },
  {
    slug: "picoctf",
    glance: { text: t("356.º de 4000", "356th of 4000"), date: t("mar 2026", "Mar 2026") },
    title: "picoCTF",
    role: "CTF Player",
    context: "2026",
    description: [
      t(
        "Uno de los CTF más reconocidos a nivel global. Competimos como equipo \"Big Brain\" junto a Gastón Lovera, Juan Ignacio Rodríguez Leiva, Lautaro Emanuel Sandoval y Jerónimo Zapata.",
        "One of the most recognized CTFs worldwide. I competed in team \"Big Brain\" with Gastón Lovera, Juan Ignacio Rodríguez Leiva, Lautaro Emanuel Sandoval and Jerónimo Zapata.",
      ),
      t(
        "Durante varios días resolvimos desafíos de Web Exploitation, Cryptography, Reverse Engineering, Forensics, Binary Exploitation, Blockchain y General Skills, automatizando ataques con scripts propios.",
        "Over several days we solved Web Exploitation, Cryptography, Reverse Engineering, Forensics, Binary Exploitation, Blockchain and General Skills challenges, automating attacks with our own scripts.",
      ),
    ],
    highlights: [
      { icon: Trophy, text: t("Puesto 356.º mundial entre unos 4000 equipos que puntuaron", "Ranked 356th worldwide among about 4000 scoring teams") },
      { icon: CheckCircle2, text: t("67 de 70 desafíos resueltos · 13.100 / 14.500 puntos", "67 of 70 challenges solved · 13,100 / 14,500 points") },
    ],
    // Aca si son herramientas (de seguridad), no tecnologias de desarrollo
    techLabel: t("Herramientas", "Tools"),
    tech: ["Kali Linux", "Ghidra", "Wireshark", "ExifTool", "Remix IDE", "Python", "Netcat", "objdump"],
    icon: Target,
    accent: "highlight",
    links: [{ url: "https://play.picoctf.org/events/79", label: t("Competencia", "Competition"), kind: "event" }],
  },
  {
    slug: "htb-university-ctf",
    shortTitle: "Hack The Box",
    glance: { text: t("171.º de 1000", "171st of 1000"), date: t("dic 2025", "Dec 2025") },
    title: "Hack The Box University CTF",
    role: "CTF Player",
    context: "2025",
    description: [
      t(
        "Competencia internacional entre universidades de todo el mundo, con más de 5.300 jugadores en más de 1.000 equipos. A lo largo de 21 escenarios realistas resolvimos desafíos de Web, Crypto, Pwn, Reversing, Forensics, Coding y OSINT.",
        "International competition between universities from around the world, with more than 5,300 players in over 1,000 teams. Across 21 realistic scenarios we solved Web, Crypto, Pwn, Reversing, Forensics, Coding and OSINT challenges.",
      ),
      t(
        "Cada facultad competía con un único equipo: representamos a la UTN FRRe junto a Gastón Lovera.",
        "Each school competed with a single team: I represented UTN FRRe together with Gastón Lovera.",
      ),
    ],
    highlights: [
      { icon: Trophy, text: t("Puesto 171.º entre más de 1.000 equipos", "Ranked 171st out of more than 1,000 teams") },
      { icon: CheckCircle2, text: t("30 de 34 desafíos resueltos", "30 of 34 challenges solved") },
      { icon: Users, text: t("Trabajo colaborativo bajo presión en 7 categorías", "Teamwork under pressure across 7 categories") },
    ],
    icon: Flag,
    accent: "accent",
    links: [
      {
        url: "https://ctf.hackthebox.com/event/details/university-ctf-2025-tinsel-trouble-2993",
        label: t("Competencia", "Competition"),
        kind: "event",
      },
      {
        url: "https://www.linkedin.com/posts/gonzaorban_participaci%C3%B3n-en-el-university-ctf-2025-share-7409708584382472192--8PJ",
        label: "LinkedIn",
        kind: "linkedin",
      },
    ],
  },
]

// Icono de cada tipo de link (se muestran como botones en la portada)
const linkIcons: Record<CompetitionLink["kind"], typeof Trophy | undefined> = {
  repo: Github,
  linkedin: Linkedin,
  video: PlayCircle,
  press: Newspaper,
  prototype: MonitorSmartphone,
  icpc: UserRound,
  // Link a la competencia: sin icono, la flecha ya indica que es externo
  event: undefined,
}

// 1st, 2nd, 3rd, 4th... (11th a 13th son la excepcion)
function englishOrdinal(n: number) {
  const teen = n % 100 >= 11 && n % 100 <= 13
  const suffix = teen ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th")
  return `${n}${suffix}`
}

// Puestos de podio (1.º a 3.º) se destacan con medalla en ambar
function RankCell({ rank }: { rank: Rank }) {
  const { t } = useLanguage()
  const podium = rank.position <= 3
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap tabular-nums">
      {podium && <Medal aria-label={t("Podio", "Podium")} className="w-3.5 h-3.5 text-highlight" />}
      <span className={podium ? "font-semibold text-highlight" : "font-medium text-foreground"}>
        {t(`${rank.position}.º`, englishOrdinal(rank.position))}
      </span>
      <span className="text-muted-foreground">/ {rank.total}</span>
    </span>
  )
}

export function Competitions() {
  const { t } = useLanguage()
  const competitions = getCompetitions(t)

  return (
    <section id="competencias" className="scroll-mt-14 pt-24 md:pt-32">
      <SectionOpener
        title={t("Competencias", "Competitions")}
        image={{ src: "/competitions/quantum-jam-2026-participantes.jpg", position: "center 64%" }}
      />

      {competitions.map((competition) => {
        const links: BandLink[] = competition.links.map((link) => ({
          url: link.url,
          label: link.label,
          icon: linkIcons[link.kind],
        }))

        return (
          <FeatureBand
            key={competition.slug}
            id={competition.slug}
            title={competition.title}
            shortTitle={competition.shortTitle}
            glance={competition.glance}
            icon={competition.icon}
            accent={competition.accent}
            cover={competition.cover}
            links={links}
            meta={
              <>
                {competition.role && (
                  <span className={`font-mono ${accentStyles[competition.accent].text}`}>{competition.role}</span>
                )}
                {competition.role && competition.context && <MetaDot />}
                {competition.context && <span>{competition.context}</span>}
              </>
            }
            badge={
              competition.placement && (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-highlight/30 bg-highlight/10 px-3 py-1 text-sm font-medium text-highlight">
                  <Medal className="w-4 h-4" />
                  {competition.placement}
                </span>
              )
            }
            gallery={competition.photos && <BandGallery photos={competition.photos} />}
            aside={
              competition.tech && (
                <BandAsideBlock title={competition.techLabel ?? t("Tecnologías", "Technologies")}>
                  <BandTech items={competition.tech} />
                </BandAsideBlock>
              )
            }
          >
            <BandProse text={competition.description} />

            {competition.results && (
              <div className="max-w-3xl">
                <div className="overflow-x-auto rounded-lg border border-border/40 bg-[var(--surface)]">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      <tr>
                        <th scope="col" className="px-3 py-2.5 text-left font-medium sm:px-4">{t("Edición", "Edition")}</th>
                        <th scope="col" className="px-3 py-2.5 text-left font-medium sm:px-4">Regional</th>
                        <th scope="col" className="px-3 py-2.5 text-left font-medium sm:px-4">{t("Nacional", "National")}</th>
                        <th scope="col" className="px-3 py-2.5 sm:px-4">
                          <span className="sr-only">{t("Publicación", "Post")}</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {competition.results.map((result) => (
                        <Fragment key={result.edition}>
                          <tr className="border-t border-border/30">
                            <th scope="row" className="px-3 py-2.5 text-left font-mono font-medium text-foreground sm:px-4">
                              {result.edition}
                            </th>
                            <td className="px-3 py-2.5 sm:px-4">
                              <RankCell rank={result.regional} />
                            </td>
                            <td className="px-3 py-2.5 sm:px-4">
                              <RankCell rank={result.national} />
                            </td>
                            <td className="px-3 py-2.5 text-right sm:px-4">
                              {result.linkedinUrl && (
                                <a
                                  href={result.linkedinUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={t(
                                    `Publicación en LinkedIn sobre ${competition.title} ${result.edition}`,
                                    `LinkedIn post about ${competition.title} ${result.edition}`,
                                  )}
                                  title={t("Ver publicación en LinkedIn", "View LinkedIn post")}
                                  className="link-anim link-linkedin"
                                >
                                  <Linkedin className="w-4 h-4" />
                                </a>
                              )}
                            </td>
                          </tr>
                          {result.teammates && (
                            <tr>
                              <td colSpan={4} className="px-3 pb-3 text-muted-foreground sm:px-4">
                                <span className="inline-flex items-start gap-2">
                                  <Users aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                                  <span>{t(`Junto a ${result.teammates}`, `With ${result.teammates}`)}</span>
                                </span>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground/70">{t("Regional: sede Resistencia · puesto / total", "Regional: Resistencia site · rank / total")}</p>
              </div>
            )}

            {competition.highlights && (
              <BandHighlights items={competition.highlights} accent={competition.accent} />
            )}
          </FeatureBand>
        )
      })}
    </section>
  )
}
