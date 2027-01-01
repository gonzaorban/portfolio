"use client"

import { SectionTitle } from "@/components/section-opener"
import { useLanguage } from "@/components/language-provider"

export function About() {
  const { t } = useLanguage()

  return (
    // Sin padding abajo: la apertura de Experiencia ya trae el suyo
    <section id="sobre-mi" className="scroll-mt-20 pt-20 md:pt-24">
      <div className="container-wide grid gap-x-12 lg:grid-cols-[minmax(0,38%)_1fr]">
        <SectionTitle>{t("Sobre mí", "About me")}</SectionTitle>

        <div className="max-w-3xl space-y-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          <p>
            {t(
              "Cuando enfrento un desafío desconocido, lo investigo hasta entenderlo y encontrar una solución por mi cuenta, porque veo el aprendizaje continuo como la clave para crecer.",
              "When I face an unfamiliar challenge, I research it until I understand it and find a solution on my own, because I see continuous learning as the key to growth.",
            )}
          </p>
          <p>
            {t(
              "Me apasiona competir y motivar a otros a competir y participar en eventos tecnológicos.",
              "I am passionate about competing and about encouraging others to compete and attend tech events.",
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
