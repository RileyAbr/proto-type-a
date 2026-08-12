import { Footer } from '@/components/Footer'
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

        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '100vw',
            height: '100dvh',
            maxHeight: '100dvh',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexWrap: 'nowrap',
              width: '100%',
              maxWidth: '100vw',
              height: '100dvh',
              maxHeight: '100dvh',
              padding: 10,
            }}
          >
            <main style={{ flex: 1, height: '100%', overflow: 'hidden' }}>
              {children}
            </main>

            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}
