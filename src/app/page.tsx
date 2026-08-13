import { Link } from '@/components/Link'
import { RileyLogo } from '@/components/RileyLogo'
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
              gap: '2rem',
            }}
          >
            <div className="home-logo">
              <RileyLogo />
            </div>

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
