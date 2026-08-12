import { Link } from '@/components/Link'
import { Tilt } from '@/components/Tilt'

function HomeNavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link href={href} className="home-link home-nav-link">
      {children}
    </Link>
  )
}

function HomeSocialLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link href={href} className="home-link home-social-link">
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
] as const

const homeSocialLinks = [
  { name: 'Contact', href: '/contact' },
  { name: 'Bluesky', href: 'https://bsky.app/profile/rileyabrahamson.com' },
  { name: 'GitHub', href: 'https://github.com/RileyAbr' },
]

export default function Home() {
  return (
    <div
      style={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: '100%',
        paddingBlockStart: '0.25rem',
        paddingBlockEnd: '0.25rem',
        paddingInline: '1rem',
        overflowY: 'auto',
        scrollbarWidth: 'thin',
        scrollbarGutter: 'stable',
        scrollbarColor: 'var(--color-white) transparent',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 512,
        }}
      >
        <Tilt maxAngleX={3} maxAngleY={3}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexWrap: 'nowrap',
              gap: '3rem',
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
              <span style={{ fontSize: '5rem' }}>Riley</span>{' '}
              <span style={{ marginLeft: '-1.25rem', fontSize: '3.75rem' }}>
                Abrahamson
              </span>
            </h1>

            <nav id="home-page" className="home-nav">
              <div className="home-nav-link-wrapper">
                {homeNavLinks.map(link => (
                  <HomeNavLink key={link.name} href={link.href}>
                    {link.name}
                  </HomeNavLink>
                ))}
              </div>

              <div className="home-social-link-wrapper">
                {homeSocialLinks.map(link => (
                  <HomeSocialLink key={link.name} href={link.href}>
                    {link.name}
                  </HomeSocialLink>
                ))}
              </div>
            </nav>
          </div>
        </Tilt>
      </div>
    </div>
  )
}
