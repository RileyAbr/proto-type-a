import { FloatingBackButton } from '@/components/BackButton/FloatingBackButton'
import { Tilt } from '@/components/Tilt'

export default function NoCardListLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <FloatingBackButton />

        <Tilt>
          <div className="card-list-wrapper">
            <div
              role="presentation"
              style={{
                position: 'absolute',
                top: 0,
                left: '0.5rem',
                width: 'calc(100% - 1.6rem)',
                height: 4,
                backgroundColor: 'var(--color-white)',
                borderRadius: 16,
                zIndex: 2,
              }}
            />
            {children}
            <div
              role="presentation"
              style={{
                position: 'absolute',
                bottom: 0,
                left: '0.5rem',
                width: 'calc(100% - 1.6rem)',
                height: 4,
                backgroundColor: 'var(--color-white)',
                borderRadius: 16,
                zIndex: 2,
              }}
            />
          </div>
        </Tilt>
      </div>
    </>
  )
}
