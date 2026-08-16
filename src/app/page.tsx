import { BlueskyIcon } from '@/components/icons/BlueskyIcon'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import { WaveIcon } from '@/components/icons/WaveIcon'
import { Link } from '@/components/Link'
import { RileyLogo } from '@/components/RileyLogo'
import { Tilt } from '@/components/Tilt/Tilt'

function HomePageLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="card-double-border home-link focus-visible-outline active-click-shake"
    >
      <div className="card-double-border-content home-link-content home-page-link-content">
        {children}
      </div>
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
    <Link
      href={href}
      className="card-double-border home-link home-social-link focus-visible-outline active-click-shake"
    >
      <div className="card-double-border-content home-link-content home-social-link-content">
        {children}
      </div>
    </Link>
  )
}

const homePageLinks = [
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Projects', href: '/projects' },
  { name: 'Feed', href: '/feed' },
  { name: 'Lists', href: '/lists' },
] as const

const homeSocialLinks = [
  { name: 'Contact', href: '/contact', icon: WaveIcon },
  {
    name: 'Bluesky',
    href: 'https://bsky.app/profile/rileyabrahamson.com',
    icon: BlueskyIcon,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/RileyAbr',
    icon: GitHubIcon,
  },
] as const

export default function Home() {
  return (
    <div className="home">
      <div className="home-center">
        <Tilt maxAngleX={3} maxAngleY={3}>
          <div className="home-nav-link-list">
            <div className="home-logo">
              <RileyLogo />
            </div>

            <nav id="home-page" className="home-nav">
              <div className="home-page-link-wrapper">
                {homePageLinks.map(link => (
                  <HomePageLink key={link.name} href={link.href}>
                    {link.name}
                  </HomePageLink>
                ))}
              </div>

              <div className="home-social-link-wrapper">
                {homeSocialLinks.map(link => (
                  <HomeSocialLink key={link.name} href={link.href}>
                    {link.name}{' '}
                    <div className="home-social-link-icon-wrapper">
                      <link.icon className="home-social-link-icon" />
                    </div>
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
