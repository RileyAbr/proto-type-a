import { Tilt } from '@/components/Tilt/Tilt'
import styles from './single-adaptive-card.module.css'

export default function SingleLargeCardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={styles['single-adaptive-card-wrapper']}>
      <Tilt>
        <div className={styles['single-adaptive-card-container']}>
          <div
            className={`${styles['single-adaptive-card']} card-double-border`}
          >
            <div
              className={`${styles['card-single-scrollbar-wrapper']} card-double-border-content`}
            >
              <article className={styles['card-single-article']}>
                <div className={styles['card-single-reading-column']}>
                  {children}
                </div>
              </article>
            </div>
          </div>
        </div>
      </Tilt>
    </div>
  )
}
