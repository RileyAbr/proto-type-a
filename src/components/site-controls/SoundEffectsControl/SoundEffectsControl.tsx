'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import { SiteControlButton } from '@/components/site-controls/SiteControlButton/SiteControlButton'
import { MusicNoteFilledIcon } from '@/components/icons/MusicNoteIcon'
import { SpeakerIcon } from '@/components/icons/SpeakerIcon'

export function SoundEffectsControl({ className }: { className?: string }) {
  const [enableSfx, setEnableSfx] = useLocalStorage('enable-sfx', true)

  return (
    <SiteControlButton
      className={className}
      onClick={() => setEnableSfx(!enableSfx)}
      icon={SpeakerIcon}
      disabled={!enableSfx}
    />
  )
}
