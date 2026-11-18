import { AngleButton } from '@/components/AngleButton/AngleButton'
import { ComponentProps, JSX } from 'react'
import styles from './site-control-button.module.css'
import { SlashIcon } from '@/components/icons/SlashIcon'

export function SiteControlButton({
  icon: Icon,
  disabled,
  ...props
}: ComponentProps<typeof AngleButton> & {
  disabled: boolean
  icon: ({ className }: { className: string }) => JSX.Element
}) {
  return (
    <AngleButton variant="icon" {...props}>
      <span className={styles['site-control-icon-wrapper']}>
        <Icon className={styles['site-control-icon']} />

        {disabled && <SlashIcon className={styles['disabled-control-icon']} />}
      </span>
    </AngleButton>
  )
}
