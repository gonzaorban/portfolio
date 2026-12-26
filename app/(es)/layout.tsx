import type { ReactNode } from 'react'
import { RootDocument, getMetadata, siteViewport } from '@/components/root-document'

export const metadata = getMetadata('es')
export const viewport = siteViewport

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument lang="es">{children}</RootDocument>
}
