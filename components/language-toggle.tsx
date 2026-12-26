"use client"

import { useLanguage } from "@/components/language-provider"
import { langPaths } from "@/lib/i18n"

// Lleva a la misma pagina en el otro idioma, a la seccion que se estaba leyendo.
// Es un <a> comun: cada idioma tiene su propio layout raiz y la pagina se recarga.
export function LanguageToggle({ section }: { section: string | null }) {
  const { lang } = useLanguage()
  const target = lang === "es" ? "en" : "es"
  // En el idioma de destino, para quien no entiende el actual
  const label = target === "en" ? "Switch to English" : "Cambiar a español"

  return (
    <a
      href={`${langPaths[target]}${section ? `#${section}` : ""}`}
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border/50 font-mono text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
    >
      {target.toUpperCase()}
    </a>
  )
}
