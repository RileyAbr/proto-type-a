import { BorderBackground } from '@/components/backgrounds/BorderBackground/BorderBackground'
import { TileBackground } from '@/components/backgrounds/TileBackground/TileBackground'
import { Metadata } from 'next'
import { TemplateString } from 'next/dist/lib/metadata/types/metadata-types'
import { Dosis, Titillium_Web } from 'next/font/google'
import './globals.css'
import './reset.css'

const dosis = Dosis({
  variable: '--font-dosis',
  display: 'swap',
})

const titilliumWeb = Titillium_Web({
  variable: '--font-titillium-web',
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const baseMetaTitle: TemplateString = {
  template: '%s - Riley Abrahamson',
  default: 'Riley Abrahamson',
}

const baseMetaDescription =
  'Personal site-blog-portfolio-thing of Riley Abrahamson, internet dork trying his best.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL || ''),
  title: baseMetaTitle,
  description: baseMetaDescription,
  openGraph: {
    title: baseMetaTitle,
    description: baseMetaDescription,
    siteName: 'Riley Abrahamson',
  },
  twitter: {
    title: baseMetaTitle,
    description: baseMetaDescription,
    site: '@RileyAbrahamson',
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${titilliumWeb.className} ${dosis.variable} ${titilliumWeb.variable}`}
    >
      <head>
        <meta name="apple-mobile-web-app-title" content="Riley A" />
      </head>

      <body>
        <TileBackground />
        <BorderBackground />

        {children}
      </body>
    </html>
  )
}
