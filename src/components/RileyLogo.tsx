export function RileyLogo() {
  return (
    <h1
      style={{
        width: 'min-content',
        maxWidth: '100%',
        marginInline: 'auto',
        lineHeight: 0.9,
        fontWeight: 'bold',
        transform: 'rotate(-2deg) skew(9deg)',
        color: 'var(--color-white)',
        textShadow:
          '2px 2px 0 var(--color-black), 0 0 5px var(--color-black), 0 0 5px var(--color-black), 0 0 5px var(--color-black), 0 0 5px var(--color-black)',
      }}
    >
      <span style={{ fontSize: '5rem' }}>Riley</span>{' '}
      <span style={{ marginLeft: '-1.25rem', fontSize: '3.75rem' }}>
        Abrahamson
      </span>
    </h1>
  )
}
