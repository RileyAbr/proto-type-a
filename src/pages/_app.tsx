import BackButton from '@/components/BackButton'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { AppProviders } from '@/context'
import { NextPage } from 'next'
import type { AppProps } from 'next/app'
import { ReactElement, ReactNode } from 'react'
import '../styles/globals.css'

export type NextPageExtended<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode
  backButtonLink?: string
}

type AppPropsWithLayout = AppProps & {
  Component: NextPageExtended
}

function MyApp({ Component, pageProps }: AppPropsWithLayout) {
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
            <Header />

            <main
              style={{
                height: '100%',
                flex: 1,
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
                <section className="main-menu-layout">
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

            <Footer />
          </div>
        )}
      </AppProviders>
    </>
  )
}

export default MyApp
