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
        <div
          role="presentation"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--color-white)',
            borderRadius: 16,
            // for white and colors, use multiply with an ::after of #dddddd.
            // for black, use darken with an ::after of #000
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        ></div>
        <div style={{ position: 'relative', height: '100%', zIndex: 1 }}>
          <Link
            href="/"
            style={{
              position: 'absolute',
              top: 16,
              left: 0,
              paddingBlock: '0.5rem',
              paddingInline: '1rem',
              backgroundColor: 'var(--color-purple)',
              borderTopRightRadius: '32px',
              borderBottomRightRadius: '32px',
              fontSize: '1.25rem',
              fontWeight: 'bold',
              color: 'var(--color-white)',
              textDecoration: 'none',
            }}
          >
            👈 Back
          </Link>
          {children}
        </div>
      </div>
    </div>
  )
}
