import { TiltControl } from '@/components/site-controls/TiltControl/TiltControl'
import { cacheLife } from 'next/cache'
import styles from './footer.module.css'
import { SoundEffectsControl } from '@/components/site-controls/SoundEffectsControl/SoundEffectsControl'
import { MusicControl } from '@/components/site-controls/MusicControl/MusicControl'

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

        <TiltControl />
      </div>

      {/* <div>&#169; {await getCurrentYear()} Riley Abrahamson</div> */}
    </footer>
  )
}
