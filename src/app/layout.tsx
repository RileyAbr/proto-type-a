import { Footer } from '@/components/Footer/Footer'
import { Header } from '@/components/Header/Header'
import { TileBackground } from '@/components/TileBackground/TileBackground'
import { Dosis, Titillium_Web } from 'next/font/google'
import './globals.css'
import './reset.css'
import styles from './root-layout.module.css'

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

        <div className={styles['full-screen-page']}>
          <div className={styles['full-screen-page-padding']}>
            <Header />

            <main className={styles['main']}>{children}</main>

            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}
