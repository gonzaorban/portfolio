"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export type CatMood = "idle" | "happy" | "drowsy" | "sleep"

// Cuanto dura cada animo y cual sigue. Sin interaccion termina dormido
const nextMood: Record<CatMood, { mood: CatMood; after: number } | null> = {
  happy: { mood: "idle", after: 1_600 },
  idle: { mood: "drowsy", after: 14_000 },
  drowsy: { mood: "sleep", after: 6_000 },
  sleep: null,
}

export function useCatMood() {
  const [mood, setMood] = useState<CatMood>("idle")
  // Cambia aunque el animo sea el mismo, para reiniciar la cuenta
  const [since, setSince] = useState(0)

  useEffect(() => {
    const next = nextMood[mood]
    if (!next) return
    const timer = setTimeout(() => setMood(next.mood), next.after)
    return () => clearTimeout(timer)
  }, [mood, since])

  const cheer = useCallback((next: "idle" | "happy") => {
    setMood(next)
    setSince((count) => count + 1)
  }, [])

  return [mood, cheer] as const
}

// Un caracter por pixel. Copia los colores del gato real: naranja atigrado con
// hocico, pecho y patas blancas, cola anillada y collar negro con hebilla
const colors: Record<string, string> = {
  o: "#eb9d48", // pelo
  d: "#c4712a", // rayas
  w: "#fff4e4", // blanco
  p: "#f0a08c", // orejas y nariz
  k: "#5a2c10", // ojos cerrados
  "#": "#c9a93c", // iris
  c: "#241a33", // collar
  b: "#cfd3dc", // hebilla
}

// Sentado: solo la mitad izquierda, la derecha es su espejo
const sitting = [
  "o.......",
  "oo......",
  "owo.....",
  "owwo....",
  "owpooood",
  "oopoodod",
  "ooooodoo",
  "oooooooo",
  "ooo###ow",
  "ddo###oo",
  "ooo###oo",
  "ddowwwwp",
  ".oowwwww",
  "..cccccb",
  "..odowww",
  ".ooodoww",
  ".odoooww",
  ".oodooow",
  "oooddoow",
  "oodooood",
  "oooddood",
  "oodowwwd",
  "ooowwwwd",
].map((row) => row + [...row].reverse().join(""))

// La punta de la oreja derecha va aparte, porque se mueve sola
const EAR_ROWS = 3
const ear = sitting.slice(0, EAR_ROWS).map((row) => row.slice(8))
const sittingWithoutEar = sitting.map((row, y) => (y < EAR_ROWS ? row.slice(0, 8) : row))

const tail = [
  "....ww..",
  "....ww..",
  ".....oo.",
  ".....dd.",
  ".....oo.",
  ".....oo.",
  "....dd..",
  "....oo..",
  "...oo...",
  "oodo....",
  "ood.....",
]

// Dormido, enroscado
const sleeping = [
  "........oooooooo..............",
  ".....ooodoodoodooo............",
  "....oodoodoodoodooo.o......o..",
  "...oodoodoodoodooooowo....owo.",
  "..oodoodoodoodoooooowwo..owwo.",
  "..oodoodoodoodoooooowpooooowo.",
  ".oodoodoodoodooooooooodoodoooo",
  ".oodoodoodooddoooooooooooooooo",
  ".ooooodoodoodooooookkkoookkkoo",
  ".ooooooooodooooooooddowwwwoddo",
  "..owwoddooddoowwoddoowwppwwoo.",
  "..wwwwoddooddoowwwwwwowwwwwo..",
  "....wwwoooooooowwwwww.........",
]

const HEIGHT = 23
// Columna donde arranca el gato sentado, para que quede centrado
const SIT_X = 4
// Esquina de cada ojo (3x3) dentro del dibujo sentado
const eyes = [3, 10]
const EYES_Y = 8

// Une los pixeles seguidos del mismo color en un solo rectangulo
function Pixels({ rows, x: left = 0, y: top = 0 }: { rows: string[]; x?: number; y?: number }) {
  return rows.flatMap((row, y) =>
    [...row.matchAll(/([^.])\1*/g)].map((run) => (
      <rect key={`${run.index}-${y}`} x={left + run.index} y={top + y} width={run[0].length} height={1} fill={colors[run[1]]} />
    )),
  )
}

/* Mascota del sitio. Los ojos siguen al mouse; cada lugar que la usa le pasa
   el animo. Es decorativa: el boton que la envuelve lleva la descripcion. */
export function Cat({ mood = "idle", className }: { mood?: CatMood; className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [look, setLook] = useState({ x: 0, y: 1 })

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect()
      if (!box || box.bottom < 0 || box.top > window.innerHeight) return
      // La pupila (2x2) ocupa una de las cuatro esquinas del ojo
      const x = event.clientX > box.left + box.width * 0.4 ? 1 : 0
      const y = event.clientY > box.top + box.height * 0.4 ? 1 : 0
      // Mismo objeto si no cambio: React no vuelve a renderizar
      setLook((prev) => (prev.x === x && prev.y === y ? prev : { x, y }))
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <svg
      ref={ref}
      viewBox={`0 0 30 ${HEIGHT}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      data-mood={mood}
      className={cn("cat", className)}
    >
      {mood === "sleep" ? (
        <g className="cat-breath">
          <Pixels rows={sleeping} y={HEIGHT - sleeping.length} />
        </g>
      ) : (
        <>
          <g className="cat-tail">
            <Pixels rows={tail} x={SIT_X + 15} y={HEIGHT - tail.length} />
          </g>
          <Pixels rows={sittingWithoutEar} x={SIT_X} />
          <g className="cat-ear">
            <Pixels rows={ear} x={SIT_X + 8} />
          </g>
          {/* La tira del collar que cuelga */}
          <rect x={SIT_X + 9} y={14} width={1} height={3} fill={colors.c} />
          {eyes.map((eye) =>
            mood === "happy" ? (
              // Ojos cerrados de contento
              <g key={eye}>
                <rect x={SIT_X + eye} y={EYES_Y} width={3} height={3} fill={colors.o} />
                <path fill={colors.k} d={`M${SIT_X + eye} ${EYES_Y + 1}h1v1h-1z M${SIT_X + eye + 1} ${EYES_Y}h1v1h-1z M${SIT_X + eye + 2} ${EYES_Y + 1}h1v1h-1z`} />
              </g>
            ) : (
              <g key={eye}>
                {mood === "drowsy" ? (
                  // Ojos entrecerrados: parpado bajo y pupila finita
                  <>
                    <rect x={SIT_X + eye} y={EYES_Y} width={3} height={1} fill={colors.o} />
                    <rect x={SIT_X + eye} y={EYES_Y + 1} width={3} height={1} fill={colors.k} />
                    <rect x={SIT_X + eye + 1} y={EYES_Y + 2} width={1} height={1} fill="#150a05" />
                  </>
                ) : (
                  <rect x={SIT_X + eye + look.x} y={EYES_Y + look.y} width={2} height={2} fill="#150a05" />
                )}
                <g className="cat-blink">
                  <rect x={SIT_X + eye} y={EYES_Y} width={3} height={3} fill={colors.o} />
                  <rect x={SIT_X + eye} y={EYES_Y + 1} width={3} height={1} fill={colors.k} />
                </g>
              </g>
            ),
          )}
        </>
      )}
    </svg>
  )
}
