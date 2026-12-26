"use client"

import { useEffect, useRef } from "react"
import { useLanguage, type Translate } from "@/components/language-provider"

// Los bytes son texto real. Se decodifica la frase que esta bajo el mouse, y una
// de ellas es la unica pista del desafio escondido en la terminal. Solo ASCII.
const getPhrases = (t: Translate) => [
  "Gonzalo Orban",
  "Backend",
  t("Ciberseguridad", "Cybersecurity"),
  "UTN FRRe",
  t("pista: ls -a en la terminal", "hint: ls -a in the terminal"),
]

const CELL_W = 36
const CELL_H = 28
const RADIUS = 100
// Sin mouse (celular) las frases se muestran de a una
const CYCLE_MS = 2600

export function HexBackground() {
  const { t } = useLanguage()
  const ref = useRef<HTMLCanvasElement>(null)
  const phrases = getPhrases(t).join("|")

  useEffect(() => {
    const canvas = ref.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !parent || !ctx) return
    const font = `14px ${getComputedStyle(document.documentElement).getPropertyValue("--font-mono") || "monospace"}`
    // A que frase pertenece cada byte (la barra que las separa no es de ninguna)
    const bytes: number[] = []
    const owner: number[] = []
    const list = phrases.split("|")
    list.forEach((phrase, index) => {
      for (const char of phrase) {
        bytes.push(char.charCodeAt(0))
        owner.push(index)
      }
      for (const char of " / ") {
        bytes.push(char.charCodeAt(0))
        owner.push(-1)
      }
    })
    // Numero de frase contando las repeticiones; -1 en los separadores
    const phraseAt = (cell: number) => {
      const own = owner[cell % bytes.length]
      return own < 0 ? -1 : Math.floor(cell / bytes.length) * list.length + own
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const touch = window.matchMedia("(hover: none)").matches
    // Con movimiento reducido no rota: queda la pista a la vista
    let resting = touch && reduced ? list.length - 1 : 0
    let pointer: { x: number; y: number } | null = null
    let frame = 0

    const draw = () => {
      frame = 0
      const { clientWidth: width, clientHeight: height } = parent
      const ratio = window.devicePixelRatio || 1
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.scale(ratio, ratio)
      ctx.font = font
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      const columns = Math.ceil(width / CELL_W)
      const rows = Math.ceil(height / CELL_H)
      const active = pointer
        ? phraseAt(Math.floor(pointer.y / CELL_H) * columns + Math.floor(pointer.x / CELL_W))
        : resting
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const cell = row * columns + column
          const byte = bytes[cell % bytes.length]
          const x = column * CELL_W + CELL_W / 2
          const y = row * CELL_H + CELL_H / 2
          const inPhrase = active >= 0 && phraseAt(cell) === active
          const decoded = inPhrase || (pointer !== null && Math.hypot(x - pointer.x, y - pointer.y) < RADIUS)
          if (inPhrase) {
            ctx.fillStyle = "#ffb35c"
            ctx.fillRect(column * CELL_W, row * CELL_H, CELL_W, CELL_H)
          }
          ctx.fillStyle = inPhrase ? "#08050f" : decoded ? "#ffb35c" : "#4b3a78"
          ctx.fillText(decoded ? String.fromCharCode(byte) : byte.toString(16).padStart(2, "0"), x, y)
        }
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const onMove = (event: PointerEvent) => {
      const box = parent.getBoundingClientRect()
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top }
      schedule()
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(parent)
    parent.addEventListener("pointermove", onMove)
    parent.addEventListener("pointerdown", onMove)
    document.fonts.ready.then(schedule)
    const cycle =
      touch && !reduced
        ? setInterval(() => {
            pointer = null
            resting = (resting + 1) % list.length
            schedule()
          }, CYCLE_MS)
        : undefined
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      parent.removeEventListener("pointermove", onMove)
      parent.removeEventListener("pointerdown", onMove)
      clearInterval(cycle)
    }
  }, [phrases])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
