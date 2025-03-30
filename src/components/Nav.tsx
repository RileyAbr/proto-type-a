import { useLocalStorage } from '@/hooks/useLocalStorage'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { UrlObject } from 'url'
import useSound from 'use-sound'

type NavItemProps = {
  text: string
  href: string | UrlObject
  selected?: boolean
  onFocusCallback?: Function
  onActivatedCallback?: Function
}

const NavItem = ({
  text,
  href,
  selected,
  onFocusCallback,
  onActivatedCallback,
}: NavItemProps) => {
  const router = useRouter()
  const [volume, setVolume] = useLocalStorage('soundVolume', 1)
  const [playMenuSelect] = useSound('./sfx/Menu-Select.mp3', { volume: volume })
  const [playMenuConfirm] = useSound('./sfx/Menu-Confirm.mp3', {
    volume: volume,
  })

  console.log(volume)

  const onFocus = () => {
    if (!selected) {
      playMenuSelect()
      if (onFocusCallback) {
        onFocusCallback()
      }
    }
  }

  return (
    <Link
      className={`main-menu-list-item ${selected ? 'main-menu-list-item-selected' : ''}`}
      href={href}
      onMouseEnter={onFocus}
      onFocus={onFocus}
      onClick={e => {
        playMenuConfirm()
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
