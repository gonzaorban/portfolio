"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"
import type { Lang } from "@/lib/i18n"
import { useLanguage } from "@/components/language-provider"

// Custom X (Twitter) icon
const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const links = [
  { icon: Github, href: "https://github.com/gonzaorban", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/gonzaorban", label: "LinkedIn" },
  { icon: XIcon, href: "https://x.com/gonzaorban", label: "X" },
  { icon: Mail, href: "mailto:gonzaorban@gmail.com", label: "Email" },
]

const lastUpdatedRaw = process.env.NEXT_PUBLIC_LAST_UPDATED

// El mes va escrito en ingles: 03/04 se lee distinto segun el pais
function formatLastUpdated(lang: Lang) {
  if (!lastUpdatedRaw) return null
  return new Date(lastUpdatedRaw).toLocaleDateString(lang === "en" ? "en-US" : "es-AR", {
    day: "2-digit",
    month: lang === "en" ? "short" : "2-digit",
    year: "numeric",
  })
}

export function Footer() {
  const { lang, t } = useLanguage()
  const lastUpdated = formatLastUpdated(lang)

  return (
    <footer className="py-8 border-t border-border/30">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Name */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <span className="font-semibold text-foreground">Gonza Orban</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground">{t("Backend & Seguridad", "Backend & Security")}</span>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link w-10 h-10 flex items-center justify-center rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary/50"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 pt-6 border-t border-border/20 text-center"
        >
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Gonza Orban. {t("Desarrollado con", "Built with")} Next.js & Tailwind CSS.
          </p>
          {lastUpdated && (
            <p className="text-xs text-muted-foreground/70 mt-1">
              {t("Última actualización", "Last updated")}: {lastUpdated}
            </p>
          )}
        </motion.div>
      </div>
    </footer>
  )
}
