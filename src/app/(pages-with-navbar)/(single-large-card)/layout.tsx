import { Tilt } from '@/components/Tilt'

export default function SingleLargeCardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Tilt>
      <div className="card-single-wrapper">
        <div className="card-transparent-border">
          <div
            role="presentation"
            className="card-transparent-border-colorize-layer"
          />

          <div className="card-single-scrollbar-wrapper">
            <article className="card-single-article">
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
