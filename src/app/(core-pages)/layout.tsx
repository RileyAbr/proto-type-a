import { Footer } from '@/components/Footer/Footer'
import { Header } from '@/components/Header/Header'
import styles from './core-layout.module.css'

export default function CoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={styles['min-full-screen-page']}>
      <Header />

      <main className={styles['main']}>{children}</main>

      <Footer />
    </div>
  )
}
