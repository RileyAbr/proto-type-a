import { NextPageExtended } from '@/pages/_app'
import Head from 'next/head'
import Link from 'next/link'

const Home: NextPageExtended = () => {
  return (
    <>
      <Head>
        <title>Riley Abrahamson</title>
      </Head>

      <div>
        <div>
          <Link href="/about">About</Link>
        </div>
        <div>
          <Link href="/resume">Resume</Link>
        </div>
        <div>
          <Link href="/portfolio">Portfolio</Link>
        </div>
        <div>
          <Link href="/blog">Blog</Link>
        </div>
        <div>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </>
  )
}

Home.hideBackButton = true

export default Home
