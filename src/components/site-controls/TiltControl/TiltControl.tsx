'use client'

import { AngleButton } from '@/components/AngleButton/AngleButton'
import { SlashIcon } from '@/components/icons/SlashIcon'
import { TiltIcon } from '@/components/icons/TiltIcon'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useEffect } from 'react'
import './TiltControl.css'

export function TiltControl({ className }: { className: string }) {
  const prefersReducedMotion = usePrefersReducedMotion()

  const [enableTiltSetting, setEnableTiltSetting] = useLocalStorage(
    'enable-tilt',
    true,
  )

  console.log('enable', enableTiltSetting)
  console.log('pref', prefersReducedMotion)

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
      onClick={() => setEnableTiltSetting(!enableTiltSetting)}
    >
      <span className="tilt-control-icon-wrapper">
        <TiltIcon className="tilt-control-icon" />

        {!enableTiltSetting && <SlashIcon className="disabled-control-icon" />}
      </span>
    </AngleButton>
  )
}
