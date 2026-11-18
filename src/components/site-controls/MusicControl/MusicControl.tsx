'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import { SiteControlButton } from '@/components/site-controls/SiteControlButton/SiteControlButton'
import { MusicNoteFilledIcon } from '@/components/icons/MusicNoteIcon'

export function MusicControl({ className }: { className?: string }) {
  const [enableMusic, setEnableMusic] = useLocalStorage('enable-music', true)

  return (
    <SiteControlButton
      className={className}
      onClick={() => setEnableMusic(!enableMusic)}
      icon={MusicNoteFilledIcon}
      disabled={!enableMusic}
    />
  )
}
