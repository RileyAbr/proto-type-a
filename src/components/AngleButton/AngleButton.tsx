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
  children,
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
        `${styles['angle-button']} active-click-shake focus-visible-outline`,
        className,
      )}
    >
      <Slot.Slottable child={children}>
        {child => (
          <div className={styles['angle-button-background']}>
            <span
              className={clsx(
                styles['angle-button-inner'],
                (variant === 'default' || variant === 'text') &&
                  styles['angle-button-inner-text'],
                variant === 'icon' && styles['angle-button-inner-icon'],
              )}
            >
              {child}
            </span>
          </div>
        )}
      </Slot.Slottable>
    </Comp>
  )
}

export function AngleButton(
  props: AngleButtonProps & React.ComponentProps<typeof AngleButtonBase>,
) {
  return <AngleButtonBase {...props}>{props.children}</AngleButtonBase>
}

export function AngleButtonLink({
  backgroundColor,
  foregroundColor,
  variant = 'default',
  className,
  ...props
}: AngleButtonProps & React.ComponentProps<typeof Link>) {
  return (
    <AngleButtonBase
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}
      variant={variant}
      className={clsx(styles['angle-button-link'], className)}
      asChild
    >
      <Link {...props}>{props.children}</Link>
    </AngleButtonBase>
  )
}
