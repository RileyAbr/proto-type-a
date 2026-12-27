'use client'

import { navbarLinks } from '@/components/Header/Header'
import { NavLink } from '@/components/HeaderNavbarLink'
import { Link } from '@/components/Link'
import { RileyLogo } from '@/components/RileyLogo'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/Sheet/Sheet'
import styles from './mobile-hamburger-menu.module.css'

export function MobileHamburgerMenu() {
  return (
    <Sheet>
      <SheetTrigger></SheetTrigger>
      <SheetContent
        aria-describedby={undefined}
        onCloseAutoFocus={e => {
          e.preventDefault() // Prevent the focus from immediately returning to the hamburger button
        }}
      >
        <SheetHeader className={styles['visually-hidden-accessible']}>
          <SheetTitle id="hamburger-nav-title">Main</SheetTitle>
        </SheetHeader>
        <nav
          aria-labelledby="hamburger-nav-title"
          className={styles['hamburger-nav']}
        >
          <ul className={styles['hamburger-nav-link-list']}>
            <SheetClose asChild>
              <Link
                href="/"
                className={`${styles['hamburger-nav-link']} ${styles['hamburger-nav-logo-link']} focus-visible-outline`}
                transitionTypes={['nav-forward']}
              >
                <RileyLogo />
              </Link>
            </SheetClose>

            {navbarLinks.map(link => (
              <li key={link.name}>
                <SheetClose asChild>
                  <NavLink
                    href={link.href}
                    className={styles['hamburger-nav-link']}
                  >
                    {link.name}
                  </NavLink>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
