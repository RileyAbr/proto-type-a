import { HeaderBackgroundTriangleEdge } from '@/components/backgrounds/BackgroundTriangleEdge/BackgroundTriangleEdge'
import { NavLink } from '@/components/HeaderNavbarLink'
import { Link } from '@/components/Link'
import { MobileHamburgerMenu } from '@/components/MobileHamburgerMenu/MobileHamburgerMenu'
import { RileyLogo } from '@/components/RileyLogo'
import { ViewTransition } from 'react'
import styles from './header.module.css'

export const navbarLinks = [
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Projects', href: '/projects' },
  //   { name: 'Feed', href: '/feed' },
  //   { name: 'Bits', href: '/bits' },
  { name: 'Contact', href: '/contact' },
]

function Header() {
  return (
    <ViewTransition name="header-static" default="header-static">
      <header id="header" className={styles['header']}>
        <HeaderBackgroundTriangleEdge />

        <nav aria-label="Main" className={styles['header-nav']}>
          <ul className={styles['header-nav-link-list']}>
            <li>
              <Link
                href="/"
                className={`${styles['header-nav-link']} ${styles['header-nav-logo-link']} focus-visible-outline`}
                transitionTypes={['nav-back']}
              >
                <RileyLogo />
              </Link>
            </li>

            {navbarLinks.map(link => (
              <li key={link.name}>
                <NavLink href={link.href} className={styles['header-nav-link']}>
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles['header-nav-hamburger']}>
          <Link
            href="/"
            className={`${styles['header-nav-link']} ${styles['header-nav-logo-link']} focus-visible-outline`}
            transitionTypes={['nav-back']}
          >
            <RileyLogo />
          </Link>

          <MobileHamburgerMenu />
        </div>
      </header>
    </ViewTransition>
  )
}

export { Header }
