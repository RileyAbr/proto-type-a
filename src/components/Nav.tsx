import Link from 'next/link'
import { useRouter } from 'next/router'
import { UrlObject } from 'url'

type NavItemProps = {
  text: string
  href: string | UrlObject
  onFocusCallback?: Function
  onActivatedCallback?: Function
}

const NavItem = ({
  text,
  href,
  onFocusCallback,
  onActivatedCallback,
}: NavItemProps) => {
  const router = useRouter()

  return (
    <Link
      className="main-menu-list-item"
      href={href}
      onMouseEnter={onFocusCallback && (() => onFocusCallback())}
      onFocus={onFocusCallback && (() => onFocusCallback())}
      onClick={e => {
        e.preventDefault()

        if (onActivatedCallback) {
          onActivatedCallback()
        }

        setTimeout(() => {
          router.push(href)
        }, 300)
      }}
    >
      {text}
    </Link>
  )
}

export { NavItem }
