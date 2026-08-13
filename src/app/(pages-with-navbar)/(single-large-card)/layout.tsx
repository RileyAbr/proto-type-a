import { InlineBackButton } from '@/components/BackButton/InlineBackButton'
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
          <InlineBackButton />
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
