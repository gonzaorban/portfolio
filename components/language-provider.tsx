"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { Lang } from "@/lib/i18n"

// Recibe el texto en ambos idiomas y devuelve el de la pagina actual. Las dos
// versiones quedan juntas en el codigo, asi no se actualiza una y se olvida la otra.
export type Translate = (es: string, en: string) => string

const LanguageContext = createContext<Lang>("es")

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>
}

export function useLanguage(): { lang: Lang; t: Translate } {
  const lang = useContext(LanguageContext)
  return { lang, t: (es, en) => (lang === "en" ? en : es) }
}
