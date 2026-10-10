import { FloatingBackButton } from '@/components/FloatingBackButton/FloatingBackButton'
import { Header } from '@/components/Header/Header'

export default function NavbarLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />

      <div className="navbar-page-content">
        <FloatingBackButton />

        {children}
      </div>
    </>
  )
}
