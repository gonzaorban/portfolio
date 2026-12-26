export type Lang = "es" | "en"

// Ruta de cada idioma: el español queda en la raiz para no romper links ya compartidos
export const langPaths: Record<Lang, string> = { es: "/", en: "/en" }
