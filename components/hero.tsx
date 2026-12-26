"use client"

import { motion } from "framer-motion"
import { Terminal } from "./terminal"
import { Github, Linkedin, Mail, MapPin } from "lucide-react"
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
  return (
    <section className="min-h-svh flex flex-col justify-center pt-24 pb-16 lg:py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />

      {/* Desktop: presentacion a la izquierda; a la derecha el retrato como "ventana"
          (mirando hacia el nombre) y la terminal apilada sobre su esquina inferior
          derecha. Desde xl la columna derecha es un poco mas ancha, para que la terminal
          entre sin partir lineas. Celular: retrato, texto y terminal. */}
      <div className="container-wide relative z-10 grid items-center gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] xl:gap-20">
        {/* En desktop el texto se alinea arriba en vez de centrarse contra todo el bloque
            derecho: el padding (porcentaje del ancho de columna, que escala igual que el
            alto del retrato) deja el nombre a la altura de los ojos, asi la mirada cae
            sobre el. */}
        <div className="order-2 lg:order-1 lg:self-start lg:pt-[5%] xl:pt-[11%]">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-center gap-2 text-muted-foreground"
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-mono">Resistencia, Chaco, Argentina</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl 2xl:text-7xl font-bold mb-4 text-balance"
          >
            <span className="text-foreground whitespace-nowrap">Gonzalo Tomás</span>{" "}
            <span className="text-primary whitespace-nowrap">Orban</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl"
          >
            {t(
              "Desarrollando Sistemas Seguros y Escalables. Apasionado por la arquitectura de software y la ciberseguridad.",
              "Building Secure and Scalable Systems. Passionate about software architecture and cybersecurity.",
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex gap-4"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link w-11 h-11 flex items-center justify-center rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 glass glass-hover"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </div>

        <div className="relative order-1 lg:order-2">
          {/* Retrato enmarcado como una ventana, con el mismo lenguaje que la terminal.
              El fondo oscuro de la foto queda contenido en el marco, asi funciona igual
              en tema claro y oscuro. Detras, un brillo esmeralda/azul que asoma por fuera. */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="relative mx-auto w-[min(82%,340px)] lg:mx-0 lg:w-[60%] xl:w-[66%]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-transparent blur-3xl"
            />
            <div className="relative overflow-hidden rounded-lg border border-border/50 bg-card shadow-[0_24px_60px_-16px_var(--shadow-color)]">
              <div className="flex items-center gap-2 border-b border-border/50 bg-secondary/30 px-4 py-3">
                <div aria-hidden="true" className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="ml-2 font-mono text-xs text-muted-foreground">{t("~/retrato.jpg", "~/portrait.jpg")}</span>
              </div>
              <img
                src="/foto-perfil.jpg"
                alt={t("Gonzalo Orban hablando con un micrófono sobre un escenario", "Gonzalo Orban speaking into a microphone on stage")}
                width={1200}
                height={1200}
                fetchPriority="high"
                className="block aspect-square w-full object-cover"
              />
            </div>
          </motion.figure>

          {/* En desktop la terminal se apila sobre la esquina inferior derecha del retrato,
              que es solo camisa negra: la cara, el microfono, la mano abierta y el brazo
              quedan libres. Arranca al 60% del ancho del retrato en ambos breakpoints. El
              margen negativo es porcentaje del ancho de columna, igual que el alto del
              retrato, asi el solape se mantiene proporcional. El fondo solido evita que la
              foto se transparente a traves de la terminal, que es translucida. */}
          <div className="relative hidden rounded-lg bg-[var(--page-bg)] shadow-[0_24px_60px_-16px_var(--shadow-color)] lg:ml-auto lg:-mt-[27%] lg:block lg:w-[64%] xl:w-[60.4%]">
            <Terminal />
          </div>
        </div>

        <div className="order-3 lg:hidden">
          <Terminal />
        </div>
      </div>
    </section>
  )
}
