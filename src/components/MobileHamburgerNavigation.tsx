'use client'

import { navbarLinks } from '@/components/Header'
import { HeaderNavbarLink } from '@/components/HeaderNavbarLink'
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

export function MobileHamburgerNavigation() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button type="button">
          🍔
          <span className="visually-hidden-accessible">
            Open Navigation Menu
          </span>
        </button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <SheetHeader className="visually-hidden-accessible">
          <SheetTitle id="mobile-hamburger-navigation-title">Main</SheetTitle>
        </SheetHeader>
        <nav aria-labelledby="mobile-hamburger-navigation-title">
          <ul
            className=""
            style={{ margin: 0, padding: 0, listStyleType: 'none' }}
          >
            <SheetClose asChild>
              <Link href="/" className="mobile-nav-bar-logo-link">
                <RileyLogo />
              </Link>
            </SheetClose>

            {navbarLinks.map(link => (
              <li key={link.name}>
                <SheetClose asChild>
                  <HeaderNavbarLink href={link.href}>
                    {link.name}
                  </HeaderNavbarLink>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
