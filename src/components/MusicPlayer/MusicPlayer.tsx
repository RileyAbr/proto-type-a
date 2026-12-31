'use client'

import { MusicNoteFilledIcon } from '@/components/icons/MusicNoteIcon'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { backgroundMusicTracks } from '@/lib/music'
import { useEffect, useState } from 'react'
import useSound from 'use-sound'
import styles from './music-player.module.css'

export function MusicPlayer() {
  const [currentSong, setCurrentSong] = useState(backgroundMusicTracks[0])
  const [volumeLevel, setVolumeLevel] = useState(0.04)
  const [enableMusic, setEnableMusic] = useLocalStorage('enable-music', true)
  const [play, { stop, sound }] = useSound(currentSong.src, {
    soundEnabled: enableMusic,
    volume: volumeLevel,
    onplay: () => {
      console.log(`song started: ${currentSong.name} by ${currentSong.artist}`)
    },
    onend: () => {
      play()
      console.log('song ended!')
    },
    loop: true,
  })

  useEffect(() => {
    play()

    return () => {
      stop()
    }
  })

  useEffect(() => {}, [volumeLevel])

  return (
    <div
      data-music-enabled={enableMusic}
      className={styles['music-player-container']}
    >
      <MusicNoteFilledIcon className={styles['music-player-icon']} />

      <div className={styles['music-player-marquee']}>
        <p
          className={`${styles['music-player-track']} ${enableMusic ? styles['music-player-track-playing'] : ''}`}
        >
          {currentSong.name}
          <span
            className={styles['music-player-track-divider']}
            aria-hidden="true"
          >
            |
          </span>
          {currentSong.artist}
        </p>

        <p
          className={`${styles['music-player-track']} ${enableMusic ? styles['music-player-track-playing'] : ''}`}
          aria-hidden="true"
        >
          {currentSong.name}
          <span
            className={styles['music-player-track-divider']}
            aria-hidden="true"
          >
            |
          </span>
          {currentSong.artist}
        </p>
      </div>
    </div>
  )
}
