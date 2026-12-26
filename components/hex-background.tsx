"use client"

import { useEffect, useRef } from "react"

// Los bytes son texto real: cerca del mouse se ven decodificados. Incluye una
// pista para el desafio escondido en la terminal.
const message = "Gonzalo Orban / Backend / Ciberseguridad / UTN FRRe / pista: ls -a en la terminal del inicio / "
const bytes = [...new TextEncoder().encode(message)]

const CELL_W = 36
const CELL_H = 28
const RADIUS = 120

export function HexBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !parent || !ctx) return
    const font = `14px ${getComputedStyle(document.documentElement).getPropertyValue("--font-mono") || "monospace"}`
    // Sin mouse (celular) queda decodificada una zona fija a la derecha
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
      const spot = pointer ?? { x: width * 0.78, y: height * 0.36 }
      const columns = Math.ceil(width / CELL_W)
      const rows = Math.ceil(height / CELL_H)
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const byte = bytes[(row * columns + column) % bytes.length]
          const x = column * CELL_W + CELL_W / 2
          const y = row * CELL_H + CELL_H / 2
          const decoded = Math.hypot(x - spot.x, y - spot.y) < RADIUS
          if (decoded) {
            ctx.fillStyle = "#ffb35c"
            ctx.fillRect(column * CELL_W, row * CELL_H, CELL_W, CELL_H)
          }
          ctx.fillStyle = decoded ? "#08050f" : "#4b3a78"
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
    document.fonts.ready.then(schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      parent.removeEventListener("pointermove", onMove)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
