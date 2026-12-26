import type { ReactNode } from 'react'
import { RootDocument, getMetadata, siteViewport } from '@/components/root-document'

export const metadata = getMetadata('en')
export const viewport = siteViewport

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>
}
