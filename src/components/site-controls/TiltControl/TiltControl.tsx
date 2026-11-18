'use client'

import { TiltIcon } from '@/components/icons/TiltIcon'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useEffect } from 'react'
import { SiteControlButton } from '@/components/site-controls/SiteControlButton/SiteControlButton'

export function TiltControl({ className }: { className?: string }) {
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
    <SiteControlButton
      className={className}
      onClick={() => setEnableTiltSetting(!enableTiltSetting)}
      icon={TiltIcon}
      disabled={!enableTiltSetting}
    />
  )
}
