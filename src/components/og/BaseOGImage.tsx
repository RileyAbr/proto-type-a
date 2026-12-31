import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'

export const ogSize = {
  width: 1200,
  height: 630,
}

const titilliumWebFontWeight = 600
async function loadGoogleFontTitilliumWeb() {
  const url = `https://fonts.googleapis.com/css2?family=Titillium+Web:wght@${titilliumWebFontWeight}`
  const css = await (await fetch(url)).text()
  const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/)

  if (resource) {
    const response = await fetch(resource[1])
    if (response.status == 200) {
      return await response.arrayBuffer()
    }
  }

  throw new Error('failed to load font data')
}

const dosisFontWeight = 500
async function loadGoogleFontDosis() {
  const url = `https://fonts.googleapis.com/css2?family=Dosis:wght@${dosisFontWeight}`
  const css = await (await fetch(url)).text()
  const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/)

  if (resource) {
    const response = await fetch(resource[1])
    if (response.status == 200) {
      return await response.arrayBuffer()
    }
  }

  throw new Error('failed to load font data')
}

// The version of satori bundled with next/og is out-of-date, so to use fancier CSS effects like 3d rotations and blend modes we have to roll our own
export const BaseOGImage = async ({
  children,
}: {
  children: React.ReactNode
}) => {
  const satoriSVG = await satori(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <style>
        {`
            :root {
                --color-black: #080808;
                --color-black-muted: #1f1f1f;
                --color-grey: #353432;
                --color-white: #fffdff;
                --color-white-muted: #eeeff1;
                --color-purple: hsl(278, 65%, 54%); /* #9e3dd6 */
                --color-yellow: hsl(55, 96, 50); /* #F8E505 */
                --border-edge-width: 8px;
            }

            * {
                box-sizing: border-box;
            }

            .background-pattern {
                position: fixed;
                top: -50%;
                left: -50%;
                width: 190%;
                height: 190%;
                aspect-ratio: 1;
                background-size: 100px 100px;
                background-repeat: repeat;
                background-color: var(--color-purple);
                background-image: url("data:image/svg+xml,%3Csvg width='64' height='64' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3E%3Cdefs/%3E%3Cg%3E%3Cpath stroke='none' fill='hsla(00, 0%25, 90%25, 0.80)' d='M32 64 L32 32 0 32 0 0 32 0 32 32 64 32 64 64 32 64'/%3E%3C/g%3E%3C/svg%3E");
                background-blend-mode: color-burn;
                transform-origin: center;
                transform: rotate3d(-0.5, -0.2, 0.5, 336deg);
            }

            .background-border {
                position: absolute;
                display: flex;
                width: 100%;
                height: 100%;
                border-color: var(--color-black);
                border-width: var(--border-edge-width);
                border-style: solid;
                z-index: 2;
            }
        `}
      </style>
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'fixed',
            display: 'block',
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--color-white)',
            zIndex: 1,
            perspective: 800,
            overflow: 'hidden',
          }}
        >
          <div className="background-pattern"></div>
        </div>

        <div className="background-border"></div>

        {children}
      </div>
    </div>,

    {
      fonts: [
        {
          name: 'Body',
          data: await loadGoogleFontTitilliumWeb(),
          weight: titilliumWebFontWeight,
          style: 'normal',
        },
        {
          name: 'Heading',
          data: await loadGoogleFontDosis(),
          weight: dosisFontWeight,
          style: 'normal',
        },
      ],
      onStyleError: error => console.warn(error.message),
      ...ogSize,
    },
  )

  const resvg = new Resvg(satoriSVG, {})

  const pngData = new Uint8Array(resvg.render().asPng())

  // Same headers as used by @vercel/og: https://vercel.com/docs/og-image-generation/og-image-api#fonts-parameters-within-options
  const headers: HeadersInit = {
    'content-type': 'image/png',
    // 'cache-control': 'public, immutable, no-transform, max-age=31536000',
  }

  return new Response(pngData, { headers })
}
