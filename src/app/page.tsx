import { BlueskyIcon } from '@/components/icons/BlueskyIcon'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import { WaveIcon } from '@/components/icons/WaveIcon'
import { Link } from '@/components/Link'
import { RileyLogo } from '@/components/RileyLogo'
import { Tilt } from '@/components/Tilt/Tilt'
import styles from './home.module.css'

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
      className={`${styles['home-link']} card-double-border focus-visible-outline active-click-shake`}
    >
      <div
        className={`${styles['home-link-content']} ${styles['home-page-link-content']} card-double-border-content`}
      >
        {children}
      </div>
    </Link>
  )
}

function HomeSocialLink({
  href,
  className,
  children,
}: {
  href: string
  className: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={`${styles['home-link']} ${styles['home-social-link']} card-double-border focus-visible-outline active-click-shake ${styles[className]}`}
    >
      <div
        className={`${styles['home-link-content']} ${styles['home-social-link-content']} card-double-border-content`}
      >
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
  { name: 'Contact', href: '/contact', icon: WaveIcon, className: '' },
  {
    name: 'Bluesky',
    href: 'https://bsky.app/profile/rileyabrahamson.com',
    icon: BlueskyIcon,
    className: 'home-social-link-bluesky',
    color: '#1185FE',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/RileyAbr',
    icon: GitHubIcon,
    className: 'home-social-link-github',
    color: '#101411',
  },
] as const

export default function Home() {
  return (
    <div className={styles['home']}>
      <div className={styles['home-center']}>
        <Tilt maxAngleX={3} maxAngleY={3}>
          <div className={styles['home-nav-link-list']}>
            <div className={styles['home-logo']}>
              <RileyLogo />
            </div>

            <nav id="home-page" className={styles['home-nav']}>
              <div className={styles['home-page-link-wrapper']}>
                {homePageLinks.map(link => (
                  <HomePageLink key={link.name} href={link.href}>
                    {link.name}
                  </HomePageLink>
                ))}
              </div>

              <div className={styles['home-social-link-wrapper']}>
                {homeSocialLinks.map(link => (
                  <HomeSocialLink
                    key={link.name}
                    href={link.href}
                    className={link.className}
                  >
                    {link.name}{' '}
                    <div className={styles['home-social-link-icon-wrapper']}>
                      <link.icon className={styles['home-social-link-icon']} />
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
