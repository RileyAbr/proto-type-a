import { FloatingBackButton } from '@/components/BackButton/FloatingBackButton'
import { Header } from '@/components/Header'

export default function NavbarLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 1080,
          height: '100%',
          marginInline: 'auto',
          padding: '1rem',
          paddingTop: 100,
        }}
      >
        <FloatingBackButton />

        {children}
      </div>
    </>
  )
}
