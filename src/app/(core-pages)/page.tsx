import { FloatingBackButtonPlaceholder } from '@/components/FloatingBackButton/FloatingBackButton'
import { WaveIcon } from '@/components/icons/WaveIcon'
import { Link } from '@/components/Link'
import { RileyLogo } from '@/components/RileyLogo'
import { Tilt } from '@/components/Tilt/Tilt'
import { homeSocialLinks, SocialLink } from '@/lib/social-links'
import { CSSProperties } from 'react'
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
      transitionTypes={['nav-forward']}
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
  brandColor,
  children,
}: {
  href: string
  brandColor?: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      style={{ '--brand-color': brandColor } as CSSProperties}
      className={`${styles['home-link']} ${styles['home-social-link']} card-double-border focus-visible-outline active-click-shake`}
      transitionTypes={['nav-forward']}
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
  //   { name: 'Feed', href: '/feed' },
  //   { name: 'Bits', href: '/bits' },
] as const

const homeSocialLinkTiles: SocialLink[] = [
  { name: 'Contact', href: '/contact', icon: WaveIcon },
  ...homeSocialLinks,
] as const

export default function Home() {
  return (
    <>
      <FloatingBackButtonPlaceholder />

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
                  {homeSocialLinkTiles.map(link => (
                    <HomeSocialLink
                      key={link.name}
                      href={link.href}
                      brandColor={link.color}
                    >
                      <span>{link.name}</span>{' '}
                      <div className={styles['home-social-link-icon-wrapper']}>
                        <link.icon
                          className={styles['home-social-link-icon']}
                        />
                      </div>
                    </HomeSocialLink>
                  ))}
                </div>
              </nav>
            </div>
          </Tilt>
        </div>
      </div>
    </>
  )
}
