import { Tilt } from '@/components/Tilt/Tilt'
import styles from './no-card-list.module.css'

export default function NoCardListLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Tilt>
      <div className={styles['card-list-wrapper']}>
        <div
          role="presentation"
          className={`${styles['card-list-boundary']} ${styles['card-list-boundary-top']}`}
        />
        {children}
        <div
          role="presentation"
          className={`${styles['card-list-boundary']} ${styles['card-list-boundary-bottom']}`}
        />
      </div>
    </Tilt>
  )
}
