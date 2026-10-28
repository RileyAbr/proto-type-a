import { AngleButtonLink } from '@/components/AngleButton/AngleButton'
import { SocialLink } from '@/lib/social-links'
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
    <AngleButtonLink
      href={href}
      style={{ '--brand-color': brandColor } as CSSProperties}
      backgroundColor="var(--brand-color)"
      foregroundColor="contrast-color(var(--brand-color, var(--color-purple)))"
      className={styles['contact-social-link']}
    >
      <div className={styles['contact-social-link-wrapper']}>
        <div className={styles['contact-social-link-label']}>{label}</div>
        <div className={styles['contact-social-link-icon-container']}>
          {icon({ className: styles['contact-social-link-icon'] })}
        </div>
      </div>
    </AngleButtonLink>
  )
}
