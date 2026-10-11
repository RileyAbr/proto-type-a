import { TiltControl } from '@/components/site-controls/TiltControl/TiltControl'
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
      <div className={styles['footer-buttons-row']}>
        <div className={styles['footer-button-wrapper']}>
          <TiltControl className={styles['footer-button']} />
        </div>

        {/* <div>&#169; {await getCurrentYear()} Riley Abrahamson</div> */}
      </div>
    </footer>
  )
}
