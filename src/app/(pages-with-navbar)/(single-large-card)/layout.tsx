import { Tilt } from '@/components/Tilt'

export default function SingleLargeCardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Tilt>
      <div className="card-transparent-border">
        <div
          role="presentation"
          className="card-transparent-border-colorize-layer"
        />

        <div style={{ position: 'relative', height: '100%', zIndex: 1 }}>
          <div
            style={{
              width: '100%',
              height: '100%',
              paddingBlock: '3px',
              paddingRight: '3px',
            }}
          >
            <article
              style={{
                width: '100%',
                height: '100%',
                paddingTop: '4rem',
                paddingBottom: '1.5rem',
                paddingInline: '2rem',
                overflowY: 'auto',
                scrollbarWidth: 'thin',
                scrollbarGutter: 'stable',
                scrollbarColor: 'var(--color-purple-muted) transparent',
              }}
            >
              <div
                style={{
                  width: '100%',
                  maxWidth: '52rem',
                  marginBlockEnd: '2rem',
                  marginInline: 'auto',
                }}
              >
                {children}
              </div>
            </article>
          </div>
        </div>
      </div>
    </Tilt>
  )
}
