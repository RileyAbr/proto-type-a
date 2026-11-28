import { AngleButtonLink } from '@/components/AngleButton/AngleButton'
import { Heading2 } from '@/components/Typography/Typography'
import { BackgroundTriangleEdge } from '@/components/backgrounds/BackgroundTriangleEdge/BackgroundTriangleEdge'
import { LandingMovingBackgroundControl } from '@/components/site-controls/MovingBackgroundControl/MovingBackgroundControl'
import { Input } from '@/components/ui/Input/Input'
import { Label } from '@/components/ui/Label/Label'
import { Metadata } from 'next'
import { ViewTransition } from 'react'
import styles from './landing.module.css'

export const metadata: Metadata = {
  title: {
    absolute: "Welcome to Riley Abrahamson's Website!",
  },
}

export default function LandingPage() {
  return (
    <div>
      <ViewTransition name={'header-triangle-edge'}>
        <div className={styles['landing-container']}>
          <div className={styles['landing-background']}>
            <div className={styles['landing-content']}>
              <h1 className="visually-hidden-accessible">
                Welcome to rileyabrahamson.com
              </h1>

              <section className={styles['landing-disc-section']}>
                <div className={styles['landing-disc']}>
                  <div className={styles['landing-disc-center']}>
                    <div className={styles['landing-disc-hole']} />
                  </div>
                </div>
              </section>

              <section
                aria-labelledby="landing-site-settings-header"
                className={styles['landing-site-settings-section']}
              >
                <Heading2
                  id="landing-site-settings-header"
                  className={styles['landing-site-settings-header']}
                >
                  Site Settings
                </Heading2>

                <div className={styles['landing-site-settings-menu']}>
                  <Label className={styles['landing-site-settings-label']}>
                    <Input type="checkbox" /> Disable Sound Effects
                  </Label>

                  <Label className={styles['landing-site-settings-label']}>
                    <Input type="checkbox" /> Disable Music
                  </Label>

                  <Label className={styles['landing-site-settings-label']}>
                    <LandingMovingBackgroundControl /> Disable Moving Background
                  </Label>
                </div>

                <AngleButtonLink
                  href={'/landing/enter'}
                  foregroundColor="var(--color-white)"
                  backgroundColor="var(--color-purple)"
                  className={styles['landing-link']}
                >
                  Enter Site
                </AngleButtonLink>
              </section>
            </div>
          </div>

          <div className={styles['landing-triangle-edge-container']}>
            <BackgroundTriangleEdge />
          </div>
        </div>
      </ViewTransition>
    </div>
  )
}
