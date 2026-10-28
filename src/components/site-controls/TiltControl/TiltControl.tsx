'use client'

import { AngleButton } from '@/components/AngleButton/AngleButton'
import { SlashIcon } from '@/components/icons/SlashIcon'
import { TiltIcon } from '@/components/icons/TiltIcon'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useEffect } from 'react'
import styles from './tilt-control.module.css'

export function TiltControl({ className }: { className: string }) {
  const prefersReducedMotion = usePrefersReducedMotion()

  const [enableTiltSetting, setEnableTiltSetting] = useLocalStorage(
    'enable-tilt',
    true,
  )

  useEffect(() => {
    if (enableTiltSetting) {
      if (prefersReducedMotion) {
        setEnableTiltSetting(!prefersReducedMotion)
      }
    }
  }, [prefersReducedMotion])

  return (
    <AngleButton
      className={className}
      variant="icon"
      onClick={() => setEnableTiltSetting(!enableTiltSetting)}
    >
      <span className={styles['tilt-control-icon-wrapper']}>
        <TiltIcon className={styles['tilt-control-icon']} />

        {!enableTiltSetting && (
          <SlashIcon className={styles['disabled-control-icon']} />
        )}
      </span>
    </AngleButton>
  )
}
