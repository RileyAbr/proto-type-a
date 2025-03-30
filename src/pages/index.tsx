import {
  NavPreviewAside,
  NavPreviewItems,
  NavPreviewLayout,
} from '@/components/Layout'
import { NavItem } from '@/components/Nav'
import { NextPageExtended } from '@/pages/_app'
import Head from 'next/head'
import { useState } from 'react'

const homeNavLinks = ['about', 'resume', 'portfolio', 'blog', 'contact']

const Home: NextPageExtended = () => {
  const [selectedHomeLinkIndex, setSelectedHomeLinkIndex] = useState(0)

  return (
    <>
      <Head>
        <title>Riley Abrahamson</title>
      </Head>

      <NavPreviewLayout>
        <NavPreviewItems>
          {homeNavLinks.map((pageName, i) => (
            <NavItem
              key={pageName}
              text={pageName.charAt(0).toUpperCase() + pageName.slice(1)}
              href={`/${pageName}`}
              selected={selectedHomeLinkIndex === i}
              onFocusCallback={() => setSelectedHomeLinkIndex(i)}
            />
          ))}
        </NavPreviewItems>

        <NavPreviewAside>
          <div></div>
        </NavPreviewAside>
      </NavPreviewLayout>
    </>
  )
}

export default Home
