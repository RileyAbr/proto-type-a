import { Nav, NavLink } from '@/components/Nav'
import { NextPage } from 'next'
import type { AppProps } from 'next/app'
import { ReactElement, ReactNode } from 'react'
import '../styles/globals.css'

// const Main = styled.main({
//     minHeight: '80vh',
//   })

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout
}

function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  return (
    <>
      {/* <AppProviders> */}

      {Component.getLayout ? (
        Component.getLayout(<Component {...pageProps} />)
      ) : (
        <>
          <header>
            <Nav>
              <NavLink href="/about">About</NavLink>
              <NavLink href="/resume">Resume</NavLink>
              <NavLink href="/portfolio">Portfolio</NavLink>
              <NavLink href="/blog">Blog</NavLink>
              <NavLink href="/contact">Contact</NavLink>
            </Nav>
          </header>

          <main>
            <Component {...pageProps} />
          </main>
        </>
      )}

      {/* </AppProviders> */}
    </>
  )
}

export default MyApp
