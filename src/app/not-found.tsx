import { AngleButtonLink } from '@/components/AngleButton/AngleButton'
import { Heading1 } from '@/components/Typography/Typography'
import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <div className={styles['not-found-container']}>
      <Heading1 className={styles['not-found-heading']}>Not Found</Heading1>

      <AngleButtonLink className={styles['not-found-link']} href="/">
        Return Home
      </AngleButtonLink>
    </div>
  )
}
