export const StyledSection = ({ children }: { children: React.ReactNode }) => {
  return <section style={{ height: 100 }}>{children}</section>
}

export const NavPreviewLayout = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <section style={{ width: '100%', height: '100%', display: 'flex' }}>
      {children}
    </section>
  )
}

export const NavPreviewItems = ({
  children,
}: {
  children: React.ReactNode
}) => (
  <nav className="main-menu-nav-container">
    <div
      style={{
        direction: 'ltr',
        display: 'flex',
        width: '100%',
        height: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignContent: 'center',
      }}
    >
      {children}
    </div>
  </nav>
)

export const NavPreviewScrollItems = ({
  children,
}: {
  children: React.ReactNode
}) => (
  <nav className="main-menu-nav-container">
    <div
      style={{
        height: 100 /* Static value to make the non-deterministic parent height handle scrolling */,
        width: '100%',
        direction: 'ltr',
        flexDirection: 'row',
        display: 'flex',
        flexWrap: 'wrap',
      }}
    >
      {children}
    </div>
  </nav>
)

export const NavPreviewAside = ({
  children,
}: {
  children: React.ReactNode
}) => <aside className={`preview-media-container`}>{children}</aside>

type NavPreviewMediaProps = {
  title: string
  cardImage: {
    src: string
    alt: string
  }
  insetTextComponent: React.ReactNode
  cardContentComponent: React.ReactNode
}

export const NavPreviewMedia = ({
  title,
  cardImage,
  insetTextComponent,
  cardContentComponent,
}: NavPreviewMediaProps) => (
  <NavPreviewAside>
    <div
      style={{
        display: 'grid',
        width: '100%',
        height: '100%',
        placeItems: 'center',
        padding: 16,
      }}
    >
      <section className="preview-media-card-wrapper">
        <h2 className="preview-media-card-title">{title}</h2>
        <div className="preview-media-card">
          <div className="preview-media-card-inset-border-column">
            <div className="preview-media-card-angle preview-media-card-angle-top" />
            <div className="preview-media-card-inset-border">
              {insetTextComponent}
            </div>
            <div className="preview-media-card-angle preview-media-card-angle-bottom" />
          </div>

          <div className="preview-media-card-content">
            <figure
              style={{
                position: 'relative',
                width: '100%',
                margin: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cardImage.src}
                alt={cardImage.alt}
                className={`preview-media-card-image`}
              />
            </figure>

            <div>{cardContentComponent}</div>
          </div>
        </div>
      </section>
    </div>
  </NavPreviewAside>
)
