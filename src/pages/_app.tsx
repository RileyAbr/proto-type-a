import { Nav, NavLink } from '@/components/Nav'
import type { AppProps } from 'next/app'
import '../styles/globals.css'

// const Main = styled.main({
//     minHeight: '80vh',
//   })

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* <AppProviders> */}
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
      {/* </AppProviders> */}
    </>
  )
}

export default MyApp
