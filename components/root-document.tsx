import type { ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { Big_Shoulders, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { BandsProvider } from '@/components/bands-provider'
import { LanguageProvider } from '@/components/language-provider'
import { SiteNav } from '@/components/site-nav'
import { ThemeProvider } from '@/components/theme-provider'
import { langPaths, type Lang } from '@/lib/i18n'
import '@/app/globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: '--font-instrument'
})

// Titulos gigantes: solo hace falta el peso mas grueso
const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: '900',
  variable: '--font-shoulders'
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-mono'
})

// En Vercel se resuelve al dominio del deploy; en local cae a localhost.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

const title = 'Gonzalo Orban | Portfolio'

const metadataTexts: Record<Lang, { description: string; shortDescription: string; keywords: string[]; ogLocale: string; ogImage: string; ogImageAlt: string }> = {
  es: {
    description: 'Portfolio de Gonzalo Orban - Estudiante de Ingeniería en Sistemas, Desarrollador Backend y Especialista en Ciberseguridad.',
    shortDescription: 'Portfolio de Gonzalo Orban - Desarrollador Backend y Especialista en Ciberseguridad.',
    keywords: ['Desarrollador Backend', 'Ciberseguridad', 'Arquitectura de Software', 'NestJS', 'Django', 'Investigación en Seguridad', 'UTN', 'Portfolio'],
    ogLocale: 'es_AR',
    ogImage: '/og-gonzalo-orban-escenario-es.jpg',
    ogImageAlt: 'Gonzalo Orban hablando con un micrófono, junto a su nombre y el texto "Backend & Ciberseguridad"',
  },
  en: {
    description: 'Portfolio of Gonzalo Orban - Systems Engineering Student, Backend Developer and Cybersecurity Specialist.',
    shortDescription: 'Portfolio of Gonzalo Orban - Backend Developer and Cybersecurity Specialist.',
    keywords: ['Backend Developer', 'Cybersecurity', 'Software Architecture', 'NestJS', 'Django', 'Security Research', 'UTN', 'Portfolio'],
    ogLocale: 'en_US',
    ogImage: '/og-gonzalo-orban-escenario-en.jpg',
    ogImageAlt: 'Gonzalo Orban speaking into a microphone, next to his name and the text "Backend & Cybersecurity"',
  },
}

export function getMetadata(lang: Lang): Metadata {
  const texts = metadataTexts[lang]
  return {
    metadataBase: new URL(siteUrl),
    title,
    description: texts.description,
    generator: 'v0.app',
    keywords: texts.keywords,
    authors: [{ name: 'Gonzalo Orban' }],
    // Le indica a los buscadores que son la misma pagina en dos idiomas
    alternates: { canonical: langPaths[lang], languages: langPaths },
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      title,
      description: texts.description,
      url: langPaths[lang],
      locale: texts.ogLocale,
      type: 'website',
      // WhatsApp y otras apps guardan la preview por URL: si cambia la imagen, cambiar el nombre del archivo
      images: [{ url: texts.ogImage, width: 1200, height: 630, alt: texts.ogImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: texts.shortDescription,
      images: [texts.ogImage],
    },
  }
}

export const siteViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f5fc' },
    { media: '(prefers-color-scheme: dark)', color: '#08050f' },
  ],
}

// Documento comun a los dos layouts raiz: app/(es) y app/en
export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    // next-themes agrega la clase "dark" en el cliente; suppressHydrationWarning
    // evita el aviso por esa diferencia con el HTML del servidor.
    <html lang={lang} className={`${instrumentSans.variable} ${bigShoulders.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* Arranca con la preferencia del sistema; el boton de la nav la pisa */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0"
            style={{
              zIndex: 0,
              background: [
                'radial-gradient(ellipse 75% 55% at 10% 5%, var(--glow-1) 0%, transparent 65%)',
                'radial-gradient(ellipse 65% 50% at 92% 92%, var(--glow-2) 0%, transparent 60%)',
              ].join(','),
            }}
          />
          <div className="relative" style={{ zIndex: 1 }}>
            <LanguageProvider lang={lang}>
              <BandsProvider>
                <SiteNav />
                {children}
              </BandsProvider>
            </LanguageProvider>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
