"use client"

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"

interface BandsState {
  // Slug de la franja abierta; hay una sola a la vez en toda la pagina
  open: string | null
  openBand: (slug: string) => void
  closeBand: () => void
}

const BandsContext = createContext<BandsState>({ open: null, openBand: () => {}, closeBand: () => {} })

export const useBands = () => useContext(BandsContext)

// En el servidor useLayoutEffect no corre y React avisa
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

const findBand = (slug: string) => document.querySelector<HTMLElement>(`article[data-band="${CSS.escape(slug)}"]`)

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"

/* Guarda que franja esta abierta y la refleja en la URL (/#hacklab), asi cada
   competencia, proyecto o evento se puede compartir con su propio link. */
export function BandsProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null)
  // Franja que se toco y donde estaba en pantalla antes del cambio
  const anchor = useRef<{ el: HTMLElement; top: number; opening: boolean } | null>(null)

  const change = useCallback((slug: string, opening: boolean) => {
    const el = findBand(slug)
    if (!el) return
    anchor.current = { el, top: el.getBoundingClientRect().top, opening }
    setOpen(opening ? slug : null)
    const { pathname, search } = window.location
    window.history.replaceState(null, "", opening ? `#${slug}` : `${pathname}${search}`)
  }, [])

  const openBand = useCallback(
    (slug: string) => {
      // Ya abierta (p. ej. desde la terminal): solo hay que ir hasta ella
      if (slug === open) findBand(slug)?.scrollIntoView({ behavior: scrollBehavior() })
      else change(slug, true)
    },
    [change, open],
  )

  const closeBand = useCallback(() => {
    if (open) change(open, false)
  }, [change, open])

  // Al cerrarse otra franja mas arriba la pagina se acorta de golpe: primero se
  // deja la tocada donde estaba y recien despues se la lleva arriba.
  useIsomorphicLayoutEffect(() => {
    const current = anchor.current
    if (!current) return
    anchor.current = null
    const { el, top, opening } = current
    const shift = el.getBoundingClientRect().top - top
    if (shift) window.scrollBy({ top: shift, behavior: "instant" })
    if (opening) el.scrollIntoView({ behavior: scrollBehavior() })
    // Cerrada desde el boton del final: la fila quedo arriba, fuera de la vista
    else if (top < 64) el.scrollIntoView({ block: "center", behavior: "instant" })
  }, [open])

  // Link directo a una franja, al cargar o al cambiar el hash con la pagina abierta
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1))
      if (slug && findBand(slug)) change(slug, true)
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [change])

  return <BandsContext.Provider value={{ open, openBand, closeBand }}>{children}</BandsContext.Provider>
}
