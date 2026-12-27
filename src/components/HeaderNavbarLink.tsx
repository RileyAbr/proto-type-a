'use client'

import { Link } from '@/components/Link'
import clsx from 'clsx'
import { usePathname } from 'next/navigation'
import { ComponentProps } from 'react'

export function NavLink(props: ComponentProps<typeof Link>) {
  const pathname = usePathname()
  const isActive = pathname
    ? props.href === '/' + pathname.split('/')[1]
    : false // checks if current page is the same as the current path or a descendent route

  return (
    <Link
      {...props}
      aria-current={isActive ? 'page' : undefined}
      className={clsx(props.className, 'focus-visible-outline')}
      transitionTypes={['nav-forward']}
    />
  )
}
