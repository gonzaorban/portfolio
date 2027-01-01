"use client"

import { useRef, type PointerEvent } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { Terminal } from "@/components/terminal"

// Custom X (Twitter) icon
const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const socialLinks = [
  { icon: Github, href: "https://github.com/gonzaorban", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/gonzaorban", label: "LinkedIn" },
  { icon: XIcon, href: "https://x.com/gonzaorban", label: "X" },
  { icon: Mail, href: "mailto:gonzaorban@gmail.com", label: "Email" },
]

export function Hero() {
  const { t } = useLanguage()
  const lightsRef = useRef<HTMLDivElement>(null)

  // Las luces siguen al mouse. Va directo al estilo, sin estado: no vuelve a renderizar
  const aimLights = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    lightsRef.current?.style.setProperty("--aim", `${(event.clientX / window.innerWidth - 0.5) * 9}deg`)
  }

  return (
    // Escenario: oscuro tambien en el tema claro, porque la foto tiene fondo negro
    <section
      onPointerMove={aimLights}
      className="dark relative flex min-h-svh flex-col justify-end overflow-hidden bg-[var(--page-bg)] text-foreground"
    >
      <div ref={lightsRef} aria-hidden="true" className="stage-lights" />

      <img
        src="/foto-perfil.jpg"
        alt={t("Gonzalo Orban hablando con un micrófono sobre un escenario", "Gonzalo Orban speaking into a microphone on stage")}
        width={1200}
        height={1200}
        fetchPriority="high"
        className="hero-photo absolute right-0 top-0 h-[62svh] w-full object-cover object-top mix-blend-lighten xl:h-full xl:w-auto xl:max-w-none xl:right-[max(0px,calc(50vw-820px))]"
      />

      <div className="container-wide relative z-10 pb-10 pt-[42svh] md:pb-12 xl:grid xl:pt-28 xl:grid-cols-[minmax(0,1fr)_430px] xl:items-end">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="display hero-title"
          >
            Gonzalo
            <br />
            Orban
          </motion.h1>

          <p className="mt-6 max-w-xl text-base text-foreground/90 md:mt-8 md:text-lg">
            {t(
              "Estudiante de 5to año de Ingeniería en Sistemas de Información en la UTN, enfocado en la intersección entre arquitectura backend y seguridad. Cuando enfrento un desafío desconocido, lo investigo hasta entenderlo y encontrar una solución por mi cuenta, porque veo el aprendizaje continuo como la clave para crecer. Me apasiona competir y motivar a otros a competir y participar en eventos tecnológicos.",
              "Fifth-year Information Systems Engineering student at UTN, working at the intersection of backend architecture and security. When I face an unfamiliar challenge, I research it until I understand it and find a solution on my own, because I see continuous learning as the key to growth. I am passionate about competing and about encouraging others to compete and attend tech events.",
            )}
          </p>
          <p className="mt-3 max-w-xl text-base text-muted-foreground">
            {t(
              "Becario de investigación en CInApTIC. Resistencia, Chaco, Argentina.",
              "Research scholarship holder at CInApTIC. Resistencia, Chaco, Argentina.",
            )}
          </p>

          <div className="mt-7 flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-foreground hover:bg-primary hover:text-primary-foreground"
                aria-label={link.label}
              >
                <link.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Solo presentacion. En escritorio ocupa el hueco oscuro de la foto; en celular va debajo del texto */}
        <Terminal />
      </div>
    </section>
  )
}
