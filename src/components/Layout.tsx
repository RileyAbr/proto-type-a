export const StyledSection = ({ children }: { children: React.ReactNode }) => {
  return <section style={{ height: 100 }}>{children}</section>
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

export const NavPreviewMedia = ({
  children,
}: {
  children: React.ReactNode
}) => (
  <aside className={`preview-media-container`}>
    <div
      style={{
        display: 'grid',
        width: '100%',
        height: '100%',
        placeItems: 'center',
        padding: 16,
      }}
    >
      {children}
    </div>
  </aside>
)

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
