import { Link } from '@/components/Link'

const navbarLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Projects', href: '/projects' },
  { name: 'Feed', href: '/feed' },
  { name: 'Lists', href: '/lists' },
  { name: 'Contact', href: '/contact' },
]

function Header() {
  return (
    <header id="header">
      <nav aria-label="Main" className="header-nav-bar">
        <ul
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'nowrap',
            gap: '1.75rem',
            margin: 0,
            padding: 0,
            listStyle: 'none',
          }}
        >
          {navbarLinks.map(link => (
            <li key={link.name}>
              <Link
                href={link.href}
                style={{
                  color: 'var(--color-foreground)',
                  fontWeight: 'bold',
                }}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Main Mobile" className="header-nav-bar-hamburger ">
        <button type="button">🍔</button>
      </nav>
    </header>
  )
}

export { Header }
