import { SocialLink } from '@/lib/social-links'
import Link from 'next/link'
import { CSSProperties } from 'react'
import styles from './contact-social-link.module.css'

export function ContactSocialLink({
  label,
  href,
  icon,
  brandColor,
}: {
  label: string
  href: SocialLink['href']
  icon: SocialLink['icon']
  brandColor?: string
}) {
  return (
    <Link
      href={href}
      style={{ '--brand-color': brandColor } as CSSProperties}
      className={`${styles['contact-social-link']} active-click-shake focus-visible-outline`}
    >
      <div className={styles['contact-social-link-label']}>{label}</div>
      <div className={styles['contact-social-link-icon-container']}>
        {icon({ className: styles['contact-social-link-icon'] })}
      </div>
    </Link>
  )
}
