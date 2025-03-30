import BackButton from '@/components/BackButton'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { AppProviders } from '@/context'
import { NextPage } from 'next'
import type { AppProps } from 'next/app'
import { ReactElement, ReactNode, useEffect, useState } from 'react'
import '../styles/globals.css'

export type NextPageExtended<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode
  thinLayout?: boolean
  backButtonLink?: string
}

type AppPropsWithLayout = AppProps & {
  Component: NextPageExtended
}

function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  const [enableBackground, setEnableBackground] = useState(false)

  useEffect(() => {
    if (enableBackground) {
      document.documentElement.style.setProperty(
        '--color-primary',
        'var(--color-white)',
      )
      document.documentElement.style.setProperty(
        '--color-secondary',
        'var(--color-black)',
      )
      document.documentElement.style.setProperty(
        '--hover-text-blend-mode',
        'screen',
      )
    } else {
      document.documentElement.style.setProperty(
        '--color-primary',
        'var(--color-black)',
      )
      document.documentElement.style.setProperty(
        '--color-secondary',
        'var(--color-white)',
      )
      document.documentElement.style.setProperty(
        '--hover-text-blend-mode',
        'multiply',
      )
    }
  }, [enableBackground])

  return (
    <>
      <AppProviders>
        {Component.getLayout ? (
          Component.getLayout(<Component {...pageProps} />)
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexWrap: 'nowrap',
              width: '100%',
              maxWidth: '100vw',
              height: '100dvh',
              maxHeight: '100dvh',
            }}
          >
            {enableBackground && (
              <video
                style={{
                  position: 'fixed',
                  minWidth: '100%',
                  minHeight: '100%',
                  width: 'auto',
                  height: 'auto',
                  backgroundSize: 'cover',
                  zIndex: -1,
                }}
                preload="metadata"
                playsInline
                loop
                muted
                autoPlay
                disablePictureInPicture
                disableRemotePlayback
              >
                <source src="/MainMenuLoop720p24fps.webm" />
              </video>
            )}

            <Header />

            <main
              style={{
                height: '100%',
                flex: 1,
                ...(enableBackground ? { opacity: 0.9 } : {}),
              }}
            >
              <div
                style={{
                  height: '100%',
                  paddingBlock: '2vh',
                  paddingInline: '4vw',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <section
                  className={`main-menu-layout ${Component.thinLayout ? 'main-menu-layout-thin' : ''}`}
                >
                  <div className="main-menu-top-bar">
                    <div className="main-menu-top-bar-left-half">
                      {Component.backButtonLink && (
                        <BackButton href={Component.backButtonLink} />
                      )}
                    </div>
                    <div className="main-menu-top-bar-angle"></div>
                    <div className="main-menu-top-bar-right-half"></div>
                  </div>

                  <section className="main-menu-content">
                    <div style={{ height: '100%' }}>
                      <Component {...pageProps} />
                    </div>
                  </section>
                </section>
              </div>
            </main>

            <Footer
              enableBackground={enableBackground}
              setEnableBackgroundCallback={() =>
                setEnableBackground(!enableBackground)
              }
            />
          </div>
        )}
      </AppProviders>
    </>
  )
}

export default MyApp
