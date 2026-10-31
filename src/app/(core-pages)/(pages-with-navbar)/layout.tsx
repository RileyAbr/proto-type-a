import { FloatingBackButton } from '@/components/FloatingBackButton/FloatingBackButton'
import styles from './navbar-page.module.css'

export default function NavbarLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className={styles['navbar-page-content']}>
        <FloatingBackButton />

        {children}
      </div>
    </>
  )
}
