'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useEffect, useState } from 'react'
import useSound from 'use-sound'

export function MusicPlayer() {
  const [volumeLevel, setVolumeLevel] = useState(0.1)
  const [enableMusic, setEnableMusic] = useLocalStorage('enable-music', true)
  const [play, { stop }] = useSound('/music/menu-1-melee.mp3', {
    soundEnabled: enableMusic,
    volume: volumeLevel,
    onend: () => play(),
  })

  useEffect(() => {
    play()

    return () => {
      stop()
    }
  })

  useEffect(() => {}, [volumeLevel])

  return <div style={{ display: 'none' }}></div>
}
