import { useLocalStorage } from '@/hooks/useLocalStorage'
import Link from 'next/link'
import { UrlObject } from 'url'
import useSound from 'use-sound'

const BackButton = ({ href }: { href: string | UrlObject }) => {
  const [volume, setVolume] = useLocalStorage('soundVolume', 1)
  const [playMenuBack] = useSound('./sfx/Menu-Back.mp3', { volume: volume })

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
      onClick={() => playMenuBack()}
    >
      ◀ Go Back
    </Link>
  )
}

export default BackButton
