import { ogSize } from '@/components/og/BaseOGImage'
import { SidebarOGImage } from '@/components/og/SidebarOGImage'
import { ImageResponse } from 'next/og'

// export const alt = 'About - Riley Abrahamson'

// export const size = ogSize

// export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        My site
      </div>
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...ogSize,
    },
  )

  return await SidebarOGImage({
    title: 'About',
  })
}
