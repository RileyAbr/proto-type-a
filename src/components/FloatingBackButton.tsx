'use client'

import { Link } from '@/components/Link'
import { usePathname } from 'next/navigation'

export function FloatingBackButton() {
  const pathName = usePathname()

  const previousPath = pathName
    ? pathName.split('/').at(-2) !== undefined &&
      pathName.split('/').at(-2) !== ''
      ? '/' + pathName.split('/').at(-2)
      : '/'
    : '/'

  return (
    <div className="back-button-container">
      <Link
        href={previousPath}
        className="back-button active-click-shake focus-visible-outline"
      >
        👈 Back
      </Link>
    </div>
  )
}
