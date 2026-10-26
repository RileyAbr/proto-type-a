import clsx from 'clsx'
import { CSSProperties } from 'react'
import styles from './angle-button.module.css'

type AngleButtonProps = {
  backgroundColor?: string
  foregroundColor?: string
}

export function AngleButton({
  backgroundColor,
  foregroundColor,
  className,
  ...props
}: AngleButtonProps & React.ComponentProps<'button'>) {
  return (
    <button
      {...props}
      style={
        {
          '--angle-button-background-color': backgroundColor
            ? backgroundColor
            : 'var(--color-yellow)',
          '--angle-button-foreground-color': foregroundColor
            ? foregroundColor
            : 'var(--color-black)',
        } as CSSProperties
      }
      className={clsx(
        `${styles['angle-button']} focus-visible-outline`,
        className,
      )}
    >
      <div className={styles['angle-button-background']}>
        <span className={styles['angle-button-inner']}>{props.children}</span>
      </div>
    </button>
  )
}

export function AngleButtonText({
  backgroundColor,
  foregroundColor,
  className,
  ...props
}: AngleButtonProps & React.ComponentProps<'button'>) {
  return (
    <button
      {...props}
      style={
        {
          '--angle-button-background-color': backgroundColor
            ? backgroundColor
            : 'var(--color-yellow)',
          '--angle-button-foreground-color': foregroundColor
            ? foregroundColor
            : 'var(--color-black)',
        } as CSSProperties
      }
      className={clsx(
        `${styles['angle-button']} focus-visible-outline`,
        className,
      )}
    >
      <div className={styles['angle-button-background']}>
        <span
          className={`${styles['angle-button-inner']} ${styles['angle-button-inner-text']}`}
        >
          {props.children}
        </span>
      </div>
    </button>
  )
}
