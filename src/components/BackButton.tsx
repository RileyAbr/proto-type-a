import Link from 'next/link'
import { UrlObject } from 'url'

const BackButton = ({ href }: { href: string | UrlObject }) => {
  return (
    <Link
      style={{
        appearance: 'none',
        display: 'block',
        width: '100%',
        height: '100%',
        margin: 0,
        padding: 0,
        border: 'none',
        background: 'none',
        color: 'inherit',
        fontSize: 'clamp(1rem, 4vw, 2rem)',
        textAlign: 'center',
        textDecoration: 'none',
        cursor: 'pointer',
      }}
      href={href}
    >
      ◀ Go Back
    </Link>
  )
}

export default BackButton
