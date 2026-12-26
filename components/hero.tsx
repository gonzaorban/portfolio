"use client"

import { useRef, type PointerEvent } from "react"
import { motion } from "framer-motion"
import { Cat, useCatMood } from "@/components/cat"
import { Github, Linkedin, Mail } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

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
  const [mood, cheer] = useCatMood()
  const lightsRef = useRef<HTMLDivElement>(null)

  // Las luces siguen al mouse. Va directo al estilo, sin estado: no vuelve a renderizar
  const aimLights = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    lightsRef.current?.style.setProperty("--aim", `${(event.clientX / window.innerWidth - 0.5) * 9}deg`)
  }

  const goToTerminal = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById("terminal")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })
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
        className="hero-photo absolute right-0 top-0 h-[62svh] w-full object-cover object-top mix-blend-lighten lg:h-full lg:w-auto lg:max-w-none lg:right-[max(0px,calc(50vw-820px))]"
      />

      <div className="container-wide relative z-10 pb-10 pt-[42svh] md:pb-12 lg:pt-28">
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

        <p className="mt-6 max-w-xl text-lg text-foreground/90 md:mt-8 md:text-xl">
          {t(
            "Desarrollando Sistemas Seguros y Escalables. Apasionado por la arquitectura de software y la ciberseguridad.",
            "Building Secure and Scalable Systems. Passionate about software architecture and cybersecurity.",
          )}
        </p>
        <p className="mt-3 max-w-xl text-base text-muted-foreground">
          {t(
            "4to año de Ingeniería en Sistemas de Información en la UTN y becario de investigación en CInApTIC. Resistencia, Chaco, Argentina.",
            "4th-year Information Systems Engineering student at UTN and research scholarship holder at CInApTIC. Resistencia, Chaco, Argentina.",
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

      {/* La mascota se asoma en el borde del escenario y lleva a la terminal */}
      <button
        type="button"
        onClick={goToTerminal}
        onPointerEnter={() => cheer("happy")}
        onFocus={() => cheer("happy")}
        aria-label={t("Seguir a Michi, el gato, hasta la terminal", "Follow Michi the cat to the terminal")}
        className="group absolute bottom-0 right-4 z-10 flex cursor-pointer items-end gap-3 md:right-12"
      >
        <span className="mb-10 hidden bg-foreground px-3 py-1.5 text-sm font-medium text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
          {t("Seguime a la terminal", "Follow me to the terminal")}
        </span>
        <Cat mood={mood} className="block h-20 w-auto md:h-32" />
      </button>
    </section>
  )
}
