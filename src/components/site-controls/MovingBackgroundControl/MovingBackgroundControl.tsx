'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useEffect } from 'react'
import { SiteControlButton } from '@/components/site-controls/SiteControlButton/SiteControlButton'
import { MovingBackgroundIcon } from '@/components/icons/MovingBackgroundIcon'
import { Input } from '@/components/ui/Input/Input'

export function MovingBackgroundControl({ className }: { className?: string }) {
  const prefersReducedMotion = usePrefersReducedMotion()

  const [enableMovingBackgroundSetting, setEnableMovingBackgroundSetting] =
    useLocalStorage('enable-moving-background', true)

  useEffect(() => {
    if (enableMovingBackgroundSetting) {
      if (prefersReducedMotion) {
        setEnableMovingBackgroundSetting(!prefersReducedMotion)
      }
    }
  }, [prefersReducedMotion])

  return (
    <SiteControlButton
      className={className}
      onClick={() =>
        setEnableMovingBackgroundSetting(!enableMovingBackgroundSetting)
      }
      icon={MovingBackgroundIcon}
      disabled={!enableMovingBackgroundSetting}
    />
  )
}

export function LandingMovingBackgroundControl() {
  const prefersReducedMotion = usePrefersReducedMotion()

  const [enableMovingBackgroundSetting, setEnableMovingBackgroundSetting] =
    useLocalStorage('enable-moving-background', true)

  useEffect(() => {
    if (enableMovingBackgroundSetting) {
      if (prefersReducedMotion) {
        setEnableMovingBackgroundSetting(!prefersReducedMotion)
      }
    }
  }, [prefersReducedMotion])

  return (
    <Input
      type="checkbox"
      checked={!enableMovingBackgroundSetting}
      onChange={() => {
        setEnableMovingBackgroundSetting(!enableMovingBackgroundSetting)
      }}
    />
  )
}
