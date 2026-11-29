import { MusicPlayer } from '@/components/MusicPlayer/MusicPlayer'
import { MovingBackgroundControl } from '@/components/site-controls/MovingBackgroundControl/MovingBackgroundControl'
import { MusicControl } from '@/components/site-controls/MusicControl/MusicControl'
import { SoundEffectsControl } from '@/components/site-controls/SoundEffectsControl/SoundEffectsControl'
import { cacheLife } from 'next/cache'
import styles from './footer.module.css'

async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

export async function Footer() {
  return (
    <footer id="footer" className={styles['footer']}>
      <div className={styles['footer-music-row']}>
        <MusicPlayer />
      </div>

      <div className={styles['footer-buttons-row']}>
        <SoundEffectsControl />

        <MusicControl />

        <MovingBackgroundControl />

        {/* <TiltControl /> */}
      </div>

      {/* <div>&#169; {await getCurrentYear()} Riley Abrahamson</div> */}
    </footer>
  )
}
