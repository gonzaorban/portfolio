"use client"

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { useInView, useReducedMotion } from "framer-motion"
import { useBands } from "@/components/bands-provider"
import { Cat, useCatMood } from "@/components/cat"
import { cn } from "@/lib/utils"
import { useLanguage, type Translate } from "@/components/language-provider"

interface Entry {
  id: number
  command?: string
  output: string[]
}

// Flag del mini desafio, en base64. Esta a la vista a proposito: la gracia es
// encontrarla (ls -a) y decodificarla, no protege nada.
const ENCODED_FLAG = "Z29uemF7ZWxfZ2F0b190YW1iaWVuX3VzYV9jYXR9"

// Acepta base64 comun y rechaza lo que no da texto legible
function decodeBase64(text: string): string | null {
  try {
    const bytes = Uint8Array.from(atob(text), (char) => char.charCodeAt(0))
    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
    return decoded && !/[\x00-\x08\x0e-\x1f]/.test(decoded) ? decoded : null
  } catch {
    return null
  }
}

const getFiles = (t: Translate): Record<string, string[]> => ({
  [t("rol.txt", "role.txt")]: [
    t("Desarrollador Backend", "Backend Developer"),
    t("Investigador en Ciberseguridad", "Cybersecurity Researcher"),
    t("Arquitecto de Software", "Software Architect"),
  ],
  [t("estado.txt", "status.txt")]: [
    t("4to Año - Ingeniería en Sistemas de Información @ UTN", "4th Year - Information Systems Engineering @ UTN"),
    t("Becario de Investigación CInApTIC", "Research Scholarship Holder at CInApTIC"),
  ],
  [t("contacto.txt", "contact.txt")]: ["gonzaorban@gmail.com", "github.com/gonzaorban", "linkedin.com/in/gonzaorban"],
  "michi.txt": [t("Michi. Naranja atigrado. Especialista en siestas.", "Michi. Orange tabby. Nap specialist.")],
  [t(".secreto", ".secret")]: [ENCODED_FLAG],
})

// Se escriben solos la primera vez que la terminal entra en pantalla
const getIntro = (t: Translate, interactive: boolean) => (interactive ? ["help"] : ["whoami", t("cat rol.txt", "cat role.txt"), "pwd"])

/* Hay dos: la del inicio solo presenta y la de Ciberseguridad es para jugar
   (interactive). La pista del desafio no se dice aca: esta en HexBackground.
   Terminal con la mascota sentada arriba. Los comandos son un juego:
   se resuelven en el navegador y no ejecutan nada real. */
export function Terminal({ interactive = false }: { interactive?: boolean }) {
  const { t } = useLanguage()
  const { openBand } = useBands()
  const reducedMotion = useReducedMotion()
  const files = getFiles(t)
  const intro = getIntro(t, interactive)

  const rootRef = useRef<HTMLDivElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(0)
  const inView = useInView(rootRef, { once: true, amount: 0.4 })

  const [entries, setEntries] = useState<Entry[]>([])
  const [value, setValue] = useState("")
  const [introStep, setIntroStep] = useState(0)
  const [typed, setTyped] = useState("")
  const [mood, cheer] = useCatMood()
  // Posicion al recorrer comandos anteriores con las flechas
  const [past, setPast] = useState<string[]>([])
  const pastIndex = useRef(0)

  const noSuchFile = (command: string, name: string) =>
    t(`${command}: ${name}: no existe ese archivo`, `${command}: ${name}: no such file`)
  const unquote = (text: string) => text.replace(/^(["'])(.*)\1$/, "$2")
  const decode = (text: string) => [decodeBase64(text) ?? t("base64: entrada inválida", "base64: invalid input")]

  const run = (raw: string): string[] | "clear" => {
    // echo <texto> | base64 -d  y  cat <archivo> | base64 -d
    const piped = raw.trim().match(/^(echo|cat)\s+(.+?)\s*\|\s*base64\s+(?:-d|--decode)$/)
    if (piped) {
      const [, source, input] = piped
      if (source === "echo") return decode(unquote(input))
      return Object.hasOwn(files, input) ? decode(files[input].join("")) : [noSuchFile("cat", input)]
    }

    const [command = "", ...args] = raw.trim().split(/\s+/)
    const argument = args.join(" ")

    switch (command.toLowerCase()) {
      case "help":
      case "ayuda":
        return [
          t("ls                   ver los archivos", "ls                list the files"),
          t("cat <archivo>        leer un archivo", "cat <file>        read a file"),
          t("base64 -d <archivo>  decodificar", "base64 -d <file>  decode"),
          t("abrir <proyecto>     ir a un proyecto", "open <project>    go to a project"),
          t("flag <flag>          validar la flag", "flag <flag>       check the flag"),
          t("clear                limpiar", "clear             clear"),
        ]
      case "whoami":
        return ["Gonzalo Tomás Orban"]
      case "pwd":
        return ["/home/gonza/resistencia-chaco-argentina"]
      case "ls": {
        const names = Object.keys(files)
        const all = args.some((arg) => /^-\w*a/i.test(arg))
        return [(all ? names : names.filter((name) => !name.startsWith("."))).join("  ")]
      }
      case "cat": {
        if (argument.toLowerCase() === "michi") {
          cheer("happy")
          return [t("Miau.", "Meow.")]
        }
        if (!argument) {
          cheer("happy")
          return [t("Miau. (Para leer un archivo: cat rol.txt)", "Meow. (To read a file: cat role.txt)")]
        }
        if (argument === "michi.txt") cheer("happy")
        return Object.hasOwn(files, argument)
          ? files[argument]
          : [noSuchFile("cat", argument)]
      }
      case "abrir":
      case "open": {
        const slugs = [...document.querySelectorAll<HTMLElement>("[data-band]")].map((el) => el.dataset.band ?? "")
        if (slugs.includes(argument)) {
          openBand(argument)
          return [t(`Abriendo ${argument}...`, `Opening ${argument}...`)]
        }
        return [t("Elegí uno: abrir <item>", "Pick one: open <item>"), slugs.join("  ")]
      }
      case "echo":
        return [unquote(argument)]
      case "base64": {
        const file = argument.match(/^(?:-d|--decode)\s+(.+)$/)?.[1]
        if (!file) return [t("Uso: base64 -d <archivo>", "Usage: base64 -d <file>")]
        return Object.hasOwn(files, file) ? decode(files[file].join("")) : [noSuchFile("base64", file)]
      }
      case "flag": {
        if (!argument) return [t("Uso: flag gonza{...}", "Usage: flag gonza{...}")]
        if (argument === atob(ENCODED_FLAG)) {
          cheer("happy")
          return [
            t("¡Flag correcta! Michi está orgulloso.", "Correct flag! Michi is proud of you."),
            t("Contame cómo la encontraste: gonzaorban@gmail.com", "Tell me how you found it: gonzaorban@gmail.com"),
          ]
        }
        return [t("Esa no es. Seguí buscando.", "Not that one. Keep looking.")]
      }
      case "michi":
      case "miau":
      case "meow":
        cheer("happy")
        return [t("Miau.", "Meow.")]
      case "sudo":
        return [t("No tenés permisos. Michi tampoco.", "Permission denied. Michi doesn't have it either.")]
      case "rm":
        return [t("Michi se sentó sobre el teclado. Operación cancelada.", "Michi sat on the keyboard. Operation cancelled.")]
      case "clear":
        return "clear"
      default:
        return [t(`${command}: comando no encontrado. Probá con help`, `${command}: command not found. Try help`)]
    }
  }

  const execute = (command: string) => {
    const output = run(command)
    if (output === "clear") setEntries([])
    else setEntries((prev) => [...prev, { id: nextId.current++, command, output }])
  }

  // Presentacion automatica: tipea de a una letra y ejecuta al completar
  useEffect(() => {
    if (!inView || introStep >= intro.length) return
    const command = intro[introStep]
    const done = reducedMotion || typed.length >= command.length
    const timer = setTimeout(
      () => {
        if (!done) return setTyped(command.slice(0, typed.length + 1))
        execute(command)
        setTyped("")
        setIntroStep(introStep + 1)
      },
      reducedMotion ? 0 : done ? 350 : 45,
    )
    return () => clearTimeout(timer)
  }, [inView, introStep, typed, reducedMotion])

  useEffect(() => {
    if (inView) cheer("idle")
  }, [inView, cheer])

  // Solo se desplaza la terminal, nunca la pagina
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [entries, typed])

  // Si alguien escribe antes de que termine la presentacion, se completa de una vez
  const finishIntro = () => {
    if (introStep >= intro.length) return
    intro.slice(introStep).forEach(execute)
    setTyped("")
    setIntroStep(intro.length)
  }

  const submit = (command: string) => {
    if (!command.trim()) return
    finishIntro()
    cheer("idle")
    execute(command)
    const history = [...past, command]
    setPast(history)
    pastIndex.current = history.length
    setValue("")
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
    event.preventDefault()
    const step = event.key === "ArrowUp" ? -1 : 1
    pastIndex.current = Math.min(past.length, Math.max(0, pastIndex.current + step))
    setValue(past[pastIndex.current] ?? "")
  }

  const shortcuts = ["help", "ls", t("abrir hacklab", "open hacklab")]
  const playing = introStep < intro.length

  return (
    <div ref={rootRef} id={interactive ? "terminal" : undefined} className="dark scroll-mt-24 pt-24 md:pt-28">
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            cheer("happy")
            setEntries((prev) => [...prev, { id: nextId.current++, output: [t("Miau.", "Meow.")] }])
          }}
          aria-label={t("Acariciar a Michi", "Pet Michi")}
          className="absolute bottom-full right-6 z-10 cursor-pointer"
        >
          <Cat mood={mood} className="block h-20 w-auto md:h-24" />
        </button>

        <div className="overflow-hidden rounded-lg border border-border bg-[#0d0818] text-foreground">
          <div className="border-b border-border bg-secondary px-4 py-2.5 font-mono text-xs text-muted-foreground">
            gonza@portfolio:~
          </div>

          <div
            ref={logRef}
            role="log"
            aria-label={t("Salida de la terminal", "Terminal output")}
            onClick={() => {
              // Click en cualquier parte enfoca, salvo que este seleccionando texto
              if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true })
            }}
            className={cn("space-y-3 overflow-y-auto px-4 py-4 font-mono text-sm leading-6", interactive ? "h-[340px]" : "h-[312px] sm:h-[288px]")}
          >
            {entries.map((entry) => (
              <div key={entry.id}>
                {entry.command && <p className="break-words text-primary">$ {entry.command}</p>}
                {entry.output.map((line, i) => (
                  <p key={i} className="whitespace-pre-wrap break-words text-foreground/90">
                    {line}
                  </p>
                ))}
              </div>
            ))}
            {(playing || !interactive) && (
              <p aria-hidden="true" className="text-primary">
                $ {typed}
                <span className="terminal-cursor ml-0.5 inline-block h-4 w-2 bg-primary align-middle" />
              </p>
            )}
          </div>

          {interactive && (
            <>
              <form
                onSubmit={(event: FormEvent) => {
                  event.preventDefault()
                  submit(value)
                }}
                className="flex items-center gap-2 px-4 py-3 font-mono text-primary focus-within:bg-secondary/60"
              >
                <span aria-hidden="true">$</span>
                {/* 16px: con menos, iPhone hace zoom al enfocar */}
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  onKeyDown={onKeyDown}
                  aria-label={t("Escribí un comando", "Type a command")}
                  placeholder={t("escribí un comando", "type a command")}
                  autoCapitalize="none"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={120}
                  className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
                />
              </form>

              <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
                {shortcuts.map((command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => submit(command)}
                    className="rounded-md bg-secondary px-3 py-2 font-mono text-sm text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {command}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
