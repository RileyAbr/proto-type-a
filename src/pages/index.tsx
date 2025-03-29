import {
  NavPreviewItems,
  NavPreviewLayout,
  NavPreviewMedia,
} from '@/components/Layout'
import { NavItem } from '@/components/Nav'
import { NextPageExtended } from '@/pages/_app'
import Head from 'next/head'

const Home: NextPageExtended = () => {
  return (
    <>
      <Head>
        <title>Riley Abrahamson</title>
      </Head>

      <NavPreviewLayout>
        <NavPreviewItems>
          <NavItem text="About" href="/about" />
          <NavItem text="Resume" href="/resume" />
          <NavItem text="Portfolio" href="/portfolio" />
          <NavItem text="Blog" href="/blog" />
          <NavItem text="Contact" href="/contact" />
        </NavPreviewItems>

        <NavPreviewMedia>
          <div></div>
        </NavPreviewMedia>
      </NavPreviewLayout>
    </>
  )
}

export default Home
