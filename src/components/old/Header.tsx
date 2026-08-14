import HeaderSettingsButton from '@/components/old/HeaderSettingsButton'
import { HeaderVolumeButton } from '@/components/old/HeaderVolumeButton'
import Image from 'next/image'
import Link from 'next/link'

const Header = () => {
  return (
    <header
      style={{
        display: 'flex',
        flexWrap: 'nowrap',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'stretch',
      }}
    >
      <Link
        style={{
          display: 'block',
        }}
        href="/"
      >
        <Image
          priority
          src="/images/Riley-Logo.webp"
          width={100}
          height={50}
          style={{
            display: 'block',
            marginInline: 'auto',
            padding: '0.5rem',
            aspectRatio: '2/1',
          }}
          alt={"Riley Abrahamson's logo"} // Alt text for a logo should contain the name of the company and the word "logo"
        />
      </Link>

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '0.5rem',
          marginRight: '0.25rem',
        }}
      >
        <HeaderVolumeButton />

        <HeaderSettingsButton />
      </div>
    </header>
  )
}

export default Header
