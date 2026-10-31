import { Tilt } from '@/components/Tilt/Tilt'
import styles from './no-card-list.module.css'

export default function NoCardListLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Tilt>
      <div className={styles['card-list-wrapper']}>{children}</div>
    </Tilt>
  )
}
