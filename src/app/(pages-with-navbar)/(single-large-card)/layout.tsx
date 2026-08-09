export default function SingleLargeCardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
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
          scrollbarColor: 'var(--color-black) transparent',
        }}
      >
        {children}
      </article>
    </div>
  )
}
