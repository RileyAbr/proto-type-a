import { cacheLife } from 'next/cache'
import styles from './footer.module.css'
import { SoundEffectsControl } from '@/components/site-controls/SoundEffectsControl/SoundEffectsControl'
import { MusicControl } from '@/components/site-controls/MusicControl/MusicControl'
import { MovingBackgroundControl } from '@/components/site-controls/MovingBackgroundControl/MovingBackgroundControl'

async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

export async function Footer() {
  return (
    <footer id="footer" className={styles['footer']}>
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
