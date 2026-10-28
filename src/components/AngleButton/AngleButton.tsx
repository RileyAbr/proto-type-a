import { Link } from '@/components/Link'
import clsx from 'clsx'
import { Slot } from 'radix-ui'
import { CSSProperties } from 'react'
import styles from './angle-button.module.css'

type AngleButtonProps = {
  backgroundColor?: string
  foregroundColor?: string
  variant?: 'default' | 'icon' | 'text'
}

function AngleButtonBase({
  backgroundColor,
  foregroundColor,
  className,
  variant = 'default',
  asChild = false,
  ...props
}: AngleButtonProps &
  React.ComponentProps<'button'> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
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
          className={clsx(
            styles['angle-button-inner'],
            (variant === 'default' || variant === 'text') &&
              styles['angle-button-inner-text'],
            variant === 'icon' && styles['angle-button-inner-icon'],
          )}
        >
          {props.children}
        </span>
      </div>
    </Comp>
  )
}

export function AngleButton(
  props: AngleButtonProps & React.ComponentProps<'button'>,
) {
  return <AngleButtonBase {...props}>{props.children}</AngleButtonBase>
}

export function AngleButtonLink(
  props: AngleButtonProps & React.ComponentProps<typeof Link>,
) {
  return (
    <AngleButtonBase variant={props.variant} asChild>
      <Link {...props}>{props.children}</Link>
    </AngleButtonBase>
  )
}
