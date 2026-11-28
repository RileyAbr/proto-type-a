import {
  NavPreviewAside,
  NavPreviewItems,
  NavPreviewLayout,
} from '@/components/old/Layout'
import { NavItem } from '@/components/old/Nav'
import { NextPageExtended } from '@/old/pages/_app'
import Head from 'next/head'
import { useState } from 'react'

const homeNavLinks = ['about', 'resume', 'portfolio', 'blog', 'contact']

const homeNavIcons = [
  <svg
    key="about"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    viewBox="0 0 16 16"
  >
    <path
      stroke="none"
      d="M6 6.207v9.043a.75.75 0 0 0 1.5 0V10.5a.5.5 0 0 1 1 0v4.75a.75.75 0 0 0 1.5 0v-8.5a.25.25 0 1 1 .5 0v2.5a.75.75 0 0 0 1.5 0V6.5a3 3 0 0 0-3-3H6.236a1 1 0 0 1-.447-.106l-.33-.165A.83.83 0 0 1 5 2.488V.75a.75.75 0 0 0-1.5 0v2.083c0 .715.404 1.37 1.044 1.689L5.5 5c.32.32.5.754.5 1.207"
    ></path>
    <path stroke="none" d="M8 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"></path>
  </svg>,
  <svg
    key="resume"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    viewBox="0 0 256 256"
  >
    <path
      stroke="none"
      d="m210.78 39.25-130.25-23A16 16 0 0 0 62 29.23l-29.75 169a16 16 0 0 0 13 18.53l130.25 23a16 16 0 0 0 18.54-13l29.75-169a16 16 0 0 0-13.01-18.51M178.26 224 48 201 77.75 32 208 55ZM89.34 58.42a8 8 0 0 1 9.27-6.48l83 14.65a8 8 0 0 1-1.39 15.88 8.4 8.4 0 0 1-1.4-.12l-83-14.66a8 8 0 0 1-6.48-9.27M83.8 89.94a8 8 0 0 1 9.27-6.49l83 14.66a8 8 0 0 1-1.4 15.89 7.6 7.6 0 0 1-1.41-.13l-83-14.65a8 8 0 0 1-6.46-9.28m-5.55 31.51a8 8 0 0 1 9.27-6.45l41.48 7.29a8 8 0 0 1-1.38 15.88 8.3 8.3 0 0 1-1.4-.12l-41.5-7.33a8 8 0 0 1-6.47-9.27"
    ></path>
  </svg>,
  <svg
    key="portfolio"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    viewBox="0 0 256 256"
  >
    <path
      stroke="none"
      d="m51.51 104.49-32-32a12 12 0 0 1 0-17l32-32a12 12 0 1 1 17 17L45 64l23.49 23.51a12 12 0 0 1-17 17Zm48 0a12 12 0 0 0 17 0l32-32a12 12 0 0 0 0-17l-32-32a12 12 0 1 0-17 17L123 64 99.51 87.51a12 12 0 0 0 0 16.98M200 36h-20a12 12 0 0 0 0 24h16v136H60v-56a12 12 0 0 0-24 0v60a20 20 0 0 0 20 20h144a20 20 0 0 0 20-20V56a20 20 0 0 0-20-20"
    ></path>
  </svg>,
  <svg
    key="blog"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M12 20h9M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854zM15 5l3 3"></path>
  </svg>,
  <svg
    key="contact"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-5 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM9.5 9h.01M14.5 9h.01"></path>
    <path d="M9.5 13a3.5 3.5 0 0 0 5 0"></path>
  </svg>,
]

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
          <div
            style={{
              width: '100%',
              height: '100%',
              margin: 0,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <figure
              style={{
                width: '60%',
                height: 'auto',
                aspectRatio: 1,
              }}
            >
              {homeNavIcons[selectedHomeLinkIndex]}
            </figure>
          </div>
        </NavPreviewAside>
      </NavPreviewLayout>
    </>
  )
}

export default Home
