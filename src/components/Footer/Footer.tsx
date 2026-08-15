import { TiltControl } from '@/components/site-controls/TiltControl/TiltControl'
import { cacheLife } from 'next/cache'
import './Footer.css'

async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

export async function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="footer-buttons-row">
        <div className="footer-button-wrapper">
          <TiltControl className="footer-button" />
        </div>

        {/* <div>&#169; {await getCurrentYear()} Riley Abrahamson</div> */}
      </div>
    </footer>
  )
}
