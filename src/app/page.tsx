import { Link } from '@/components/Link'

function HomeNavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link href={href} className="home-nav-link">
      {children}
    </Link>
  )
}

const homeNavLinks = [
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Projects', href: '/projects' },
  { name: 'Feed', href: '/feed' },
  { name: 'Lists', href: '/lists' },
  { name: 'Contact', href: '/contact' },
  { name: 'Bluesky', href: 'https://bsky.app/profile/rileyabrahamson.com' },
  { name: 'GitHub', href: 'https://github.com/RileyAbr' },
] as const

export default function Home() {
  return (
    <div
      style={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: '100%',
        paddingInline: '1rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flexWrap: 'nowrap',
          gap: '3rem',
          width: '100%',
          maxWidth: 512,
        }}
      >
        <h1
          style={{
            width: 'min-content',
            maxWidth: '100%',
            marginInline: 'auto',
            lineHeight: 0.9,
            fontWeight: 'bold',
            transform: 'rotate(-2deg) skew(9deg)',
            color: 'var(--color-white)',
            textShadow:
              '2px 2px 0 var(--color-black), 0 0 5px var(--color-black), 0 0 5px var(--color-black), 0 0 5px var(--color-black), 0 0 5px var(--color-black)',
          }}
        >
          <span style={{ fontSize: '5.5rem' }}>Riley</span>{' '}
          <span style={{ marginLeft: '-1.25rem', fontSize: '4.25rem' }}>
            Abrahamson
          </span>
        </h1>

        <nav id="home-page">
          <ul
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexWrap: 'nowrap',
              gap: '1.75rem',
              margin: 0,
              padding: 0,
              listStyle: 'none',
            }}
          >
            {homeNavLinks.map(link => (
              <li key={link.name}>
                <HomeNavLink href={link.href}>{link.name}</HomeNavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
