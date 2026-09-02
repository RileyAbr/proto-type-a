'use client'

import { Link } from '@/components/Link'
import { usePathname } from 'next/navigation'
import styles from './floating-back-button.module.css'

export function FloatingBackButton() {
  const pathName = usePathname()

  const previousPath = pathName
    ? pathName.split('/').at(-2) !== undefined &&
      pathName.split('/').at(-2) !== ''
      ? '/' + pathName.split('/').at(-2)
      : '/'
    : '/'

  return (
    <div className={styles['back-button-container']}>
      <Link
        href={previousPath}
        className={`${styles['back-button']} active-click-shake focus-visible-outline`}
      >
        <span className={styles['back-button-arrow']}>👈</span> Back
      </Link>
    </div>
  )
}
