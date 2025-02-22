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
  hideBackButton?: boolean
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
              width: '100vw',
              maxWidth: '100vw',
              height: '100dvh',
            }}
          >
            <Header />

            <main
              style={{
                flex: 1,
              }}
            >
              <div
                style={{
                  height: '100%',
                  paddingBlock: '4vh',
                  paddingInline: '6vw',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    maxWidth: 1600,
                    height: '100%',
                    padding: '1%',
                    borderWidth: 6,
                    borderColor: 'var(--color-black)',
                    borderStyle: 'solid',
                    borderRadius: 25,
                  }}
                >
                  {!Component.hideBackButton && <BackButton />}

                  <Component {...pageProps} />
                </div>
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
