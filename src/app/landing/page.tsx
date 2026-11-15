import { AngleButtonLink } from '@/components/AngleButton/AngleButton'
import { BackgroundTriangleEdge } from '@/components/backgrounds/BackgroundTriangleEdge/BackgroundTriangleEdge'
import styles from './landing.module.css'

export default function LandingPage() {
  return (
    <div className={styles['landing-container']}>
      <div className={styles['landing-background']}>
        <h1>Welcome to rileyabrahamson.com</h1>

        <div>Hello World!</div>

        <AngleButtonLink
          href={'/landing/enter'}
          foregroundColor="var(--color-white)"
          backgroundColor="var(--color-purple)"
          className={styles['landing-link']}
        >
          Enter Site
        </AngleButtonLink>
      </div>

      <div className={styles['landing-triangle-edge-container']}>
        <BackgroundTriangleEdge />
      </div>
    </div>
  )
}
