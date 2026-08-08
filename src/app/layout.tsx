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

            <footer
              style={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'nowrap',
                justifyContent: 'end',
                alignItems: 'center',
                paddingBlock: '0.35rem',
                paddingInline: '0.5rem',
                fontSize: '0.9rem',
              }}
            >
              <div
                style={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  alignSelf: 'end',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: 'auto',
                    height: '100%',
                    aspectRatio: '1',
                    color: 'currentColor',
                    marginInlineEnd: '0.25rem',
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 256 256"
                  >
                    <path
                      stroke="none"
                      d="M212.92 17.71a7.89 7.89 0 0 0-6.86-1.46l-128 32A8 8 0 0 0 72 56v110.1A36 36 0 1 0 88 196v-93.75l112-28v59.85a36 36 0 1 0 16 29.9V24a8 8 0 0 0-3.08-6.29"
                    ></path>
                  </svg>
                </span>{' '}
                <span>Sample Song - Artist</span>
                <span
                  style={{
                    display: 'inline-block',
                    width: 1,
                    height: '100%',
                    backgroundColor: 'var(--color-primary)',
                    marginInline: '0.5rem',
                  }}
                />
                <span>&#169; {new Date().getFullYear()} Riley Abrahamson</span>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  )
}
