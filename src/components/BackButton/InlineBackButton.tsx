'use client'

import { Link } from '@/components/Link'
import { usePathname } from 'next/navigation'

export function InlineBackButton() {
  const pathName = usePathname()

  const previousPath = pathName
    ? pathName.split('/').at(-2) !== undefined &&
      pathName.split('/').at(-2) !== ''
      ? '/' + pathName.split('/').at(-2)
      : '/'
    : '/'

  return (
    <Link
      href={previousPath}
      style={{
        position: 'absolute',
        top: 16,
        left: 0,
        paddingBlock: '0.5rem',
        paddingInlineStart: '0.4rem',
        paddingInlineEnd: '1rem',
        backgroundColor: 'var(--color-purple)',
        borderTopRightRadius: '32px',
        borderBottomRightRadius: '32px',
        fontSize: '1.25rem',
        fontWeight: 'bold',
        color: 'var(--color-white)',
        textDecoration: 'none',
      }}
    >
      👈 Back
    </Link>
  )
}
