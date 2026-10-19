import { SocialLink } from '@/lib/social-links'
import Link from 'next/link'
import styles from './contact-social-link.module.css'

export function ContactSocialLink({
  label,
  href,
  icon,
}: {
  label: string
  href: SocialLink['href']
  icon: SocialLink['icon']
}) {
  return (
    <div>
      <Link href={href} className={styles['contact-social-link']}>
        <div className={styles['contact-social-link-label']}>{label}</div>
        <div className={styles['contact-social-link-icon-container']}>
          {icon({ className: styles['contact-social-link-icon'] })}
        </div>
      </Link>
    </div>
  )
}
