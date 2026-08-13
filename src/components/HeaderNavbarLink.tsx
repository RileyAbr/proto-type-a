'use client'

import { Link } from '@/components/Link'
import clsx from 'clsx'
import { usePathname } from 'next/navigation'
import { ComponentProps } from 'react'

export function HeaderNavbarLink(props: ComponentProps<typeof Link>) {
  const pathname = usePathname()
  const isActive = pathname
    ? props.href === '/' + pathname.split('/')[1]
    : false // checks if current page is the same as the current path or a descendent route

  return (
    <Link
      {...props}
      className={clsx(
        props.className,
        'header-nav-bar-link focus-visible-outline',
        isActive ? 'header-nav-bar-link-active' : '',
      )}
    />
  )
}
