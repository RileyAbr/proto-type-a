import { Tilt } from '@/components/Tilt/Tilt'
import styles from './single-large-card.module.css'

export default function SingleLargeCardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={`${styles['single-card-wrapper']}`}>
      <Tilt>
        <div className={`${styles['single-card']} card-double-border`}>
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
      </Tilt>
    </div>
  )
}
