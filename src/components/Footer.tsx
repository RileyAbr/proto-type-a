const Footer = () => {
  return (
    <footer
      style={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBlock: '0.25rem',
        paddingRight: '0.5rem',
        fontSize: '0.9rem',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          width: 'auto',
          height: '100%',
          aspectRatio: '1',
          color: 'var(--color-black)',
          marginInlineEnd: '0.25rem',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="0"
          viewBox="0 0 256 256"
        >
          <path
            stroke="none"
            d="M212.92 17.71a7.89 7.89 0 0 0-6.86-1.46l-128 32A8 8 0 0 0 72 56v110.1A36 36 0 1 0 88 196v-93.75l112-28v59.85a36 36 0 1 0 16 29.9V24a8 8 0 0 0-3.08-6.29"
          ></path>
        </svg>
      </span>{' '}
      <span>Sample Song - Artist</span>
      <span
        style={{
          display: 'inline-block',
          width: 1,
          height: '100%',
          backgroundColor: 'var(--color-black)',
          marginInline: '0.5rem',
        }}
      />
      <span>&#169; {new Date().getFullYear()} Riley Abrahamson</span>
    </footer>
  )
}

export default Footer
