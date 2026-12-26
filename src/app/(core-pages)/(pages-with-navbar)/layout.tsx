import { FloatingBackButton } from '@/components/FloatingBackButton/FloatingBackButton'
import { ViewTransition } from 'react'
import styles from './navbar-page.module.css'

export default function NavbarLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ViewTransition>
      <div className={styles['navbar-page-content']}>
        <FloatingBackButton />

        {children}
      </div>
    </ViewTransition>
  )
}
