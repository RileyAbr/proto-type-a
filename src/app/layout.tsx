import { Footer } from '@/components/Footer/Footer'
import { TileBackground } from '@/components/TileBackground.tsx'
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
      <body>
        <TileBackground />

        <div className="full-screen-page">
          <div className="full-screen-page-padding">
            <main className="main">{children}</main>

            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}
