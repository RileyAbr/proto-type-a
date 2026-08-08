import { Header } from '@/components/Header'
import { Link } from '@/components/Link'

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
        paddingTop: 80,
      }}
    >
      <Header />

      <div className="card-transparent-border">
        <Link
          href="/"
          style={{ position: 'absolute', top: 2, left: 2, fontSize: '2rem' }}
        >
          👈 Back
        </Link>
        {children}
      </div>
    </div>
  )
}
