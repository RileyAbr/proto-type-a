import { seenLandingPageMaxAgeSeconds } from '@/lib/time'
import { NextPageWithLayout } from '@/pages/_app'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'

const Landing: NextPageWithLayout = () => {
  return (
    <>
      <Head>
        <title>READY TO BEGIN?</title>
      </Head>

      <div
        style={{
          display: 'grid',
          gridTemplateRows: '85% 15%',
          gridTemplateColumns: '1fr',
          gridTemplateAreas: '"splash" "footer"',
          width: '100%',
          height: '100dvh',
          backgroundColor: 'var(--color-white)',
        }}
      >
        <main
          style={{
            gridArea: 'splash',
            display: 'flex',
            flexDirection: 'column',
            flexWrap: 'nowrap',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--color-white)',
          }}
        >
          <div style={{ flex: 3, display: 'grid', placeItems: 'center' }}>
            <Image
              priority
              src="/images/Riley-Logo.webp"
              width={700}
              height={350}
              style={{
                display: 'block',
                marginInline: 'auto',
                maxWidth: '100%',
                height: 'auto',
                aspectRatio: '2/1',
                paddingInline: '1rem',
              }}
              alt={"Riley Abrahamson's logo"} // Alt text for a logo should contain the name of the company and the word "logo"
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexWrap: 'nowrap',
              gap: '0.25rem',
            }}
          >
            <label className="checkbox-label" htmlFor="disableSound">
              <input
                className="checkbox"
                id="disableSound"
                name="disableSound"
                type="checkbox"
                onChange={e => {
                  e.target.checked
                    ? localStorage.setItem('soundVolume', '0')
                    : localStorage.setItem('soundVolume', '100')
                }}
              />
              Disable Sound
            </label>

            <label className="checkbox-label" htmlFor="disableMotion">
              <input
                className="checkbox"
                id="disableMotion"
                name="disableMotion"
                type="checkbox"
              />
              Disable Motion
            </label>
          </div>

          <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}>
            <Link
              className="button"
              style={{
                textDecoration: 'none',
              }}
              href="/"
              onClick={() => {
                document.cookie = `seenLandingPage=true; domain=${location.hostname}; path=/; maxAge=${seenLandingPageMaxAgeSeconds}; sameSite=strict; Secure`
              }}
            >
              START!
            </Link>
          </div>
        </main>

        <footer
          style={{
            gridArea: 'footer',
            display: 'flex',
            placeItems: 'end',
            justifyContent: 'center',
            backgroundColor: 'var(--color-black)',
          }}
        >
          <div
            style={{
              color: 'var(--color-white)',
            }}
          >
            &#169; {new Date().getFullYear()} Riley Abrahamson
          </div>
        </footer>
      </div>
    </>
  )
}

Landing.getLayout = (page: React.ReactElement) => <>{page}</>

export default Landing
