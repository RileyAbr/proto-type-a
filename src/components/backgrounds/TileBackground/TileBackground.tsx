'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import styles from './tile-background.module.css'
import { CSSProperties } from 'react'

function TileBackground() {
  const [enableMovingBackgroundSetting] = useLocalStorage(
    'enable-moving-background',
    true,
  )

  return (
    <div className={styles['site-background']}>
      <div
        style={
          {
            '--moving-background-animation-play-state':
              enableMovingBackgroundSetting ? 'running' : 'paused',
          } as CSSProperties
        }
        className={styles['site-background-tiles-pattern']}
      />
    </div>
  )
}

export { TileBackground }
