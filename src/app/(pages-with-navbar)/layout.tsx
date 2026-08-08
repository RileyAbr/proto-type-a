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
          width: '100%',
          maxWidth: 1080,
          height: '100%',
          marginInline: 'auto',
          padding: '1rem',
          paddingTop: 80,
        }}
      >
        <div className="card-double-border">{children}</div>

        {/* <div className="large-content-container">{children}</div> */}
      </div>
    </>
  )
}
