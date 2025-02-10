import { seenLandingPageMaxAgeSeconds } from '@/lib/time'
import { NextPageWithLayout } from '@/pages/_app'
import Head from 'next/head'
import Link from 'next/link'

const Landing: NextPageWithLayout = () => {
  return (
    <div>
      <Head>
        <title>READY TO BEGIN?</title>
      </Head>

      <div>Hello!</div>

      <div>
        <Link
          href="/"
          onClick={() => {
            document.cookie = `seenLandingPage=true; domain=${location.hostname}; path=/; maxAge=${seenLandingPageMaxAgeSeconds}; sameSite=strict; Secure`
          }}
        >
          Start!
        </Link>
      </div>
    </div>
  )
}

Landing.getLayout = (page: React.ReactElement) => <>{page}</>

export default Landing
