import { Link } from '@/components/Link'
import clsx from 'clsx'
import styles from './angle-button.module.css'

export function AngleButton(props: React.ComponentProps<'button'>) {
  return (
    <button
      {...props}
      className={clsx(
        `${styles['angle-button']} focus-visible-outline`,
        props.className,
      )}
    >
      <span className={styles['angle-button-inner']}>{props.children}</span>
    </button>
  )
}

export function AngleButtonLink(props: React.ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={clsx(
        `${styles['angle-button']} focus-visible-outline`,
        props.className,
      )}
    >
      <span className={styles['angle-button-inner']}>{props.children}</span>
    </Link>
  )
}
