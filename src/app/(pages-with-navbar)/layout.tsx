import { Header } from '@/components/Header'

export default function NavbarLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 1080,
        height: '100%',
        marginInline: 'auto',
        padding: '1rem',
        paddingTop: 100,
      }}
    >
      <Header />

      {children}
    </div>
  )
}
