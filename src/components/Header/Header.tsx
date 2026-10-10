import { NavLink } from '@/components/HeaderNavbarLink'
import { Link } from '@/components/Link'
import { MobileHamburgerMenu } from '@/components/MobileHamburgerMenu/MobileHamburgerMenu'
import { RileyLogo } from '@/components/RileyLogo'
import './Header.css'

export const navbarLinks = [
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Projects', href: '/projects' },
  { name: 'Feed', href: '/feed' },
  { name: 'Lists', href: '/lists' },
  { name: 'Contact', href: '/contact' },
]

function Header() {
  return (
    <header id="header" className="header">
      <nav aria-label="Main" className="header-nav">
        <ul className="header-nav-link-list">
          <li>
            <Link
              href="/"
              className="header-nav-link header-nav-logo-link focus-visible-outline"
            >
              <RileyLogo />
            </Link>
          </li>

          {navbarLinks.map(link => (
            <li key={link.name}>
              <NavLink href={link.href} className="header-nav-link">
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="header-nav-hamburger">
        <Link
          href="/"
          className="header-nav-link header-nav-logo-link focus-visible-outline"
        >
          <RileyLogo />
        </Link>

        <MobileHamburgerMenu />
      </div>
    </header>
  )
}

export { Header }
