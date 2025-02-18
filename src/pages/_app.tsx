import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { AppProviders } from '@/context'
import { NextPage } from 'next'
import type { AppProps } from 'next/app'
import { ReactElement, ReactNode } from 'react'
import '../styles/globals.css'

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout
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
              <Component {...pageProps} />
            </main>

            <Footer />
          </div>
        )}
      </AppProviders>
    </>
  )
}

export default MyApp
