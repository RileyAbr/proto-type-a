import { CSSProperties } from 'react'

function TileBackground() {
  return (
    <>
      <div
        style={
          {
            position: 'fixed',
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            border: '6px solid var(--color-background)',
            overflow: 'hidden',
            '--triangle-size': '280px',
            perspective: '800px',
          } as CSSProperties
        }
      >
        <div
          style={
            {
              // '--tile-size': '80px',
              '--tile-size': '100px',
              position: 'fixed',
              width: '190%',
              height: '190%',
              aspectRatio: 1,
              backgroundSize: 'var(--tile-size)',
              backgroundColor: 'var(--color-purple)',
              backgroundImage: 'var(--svg-background-tile)',
              backgroundBlendMode: 'color-burn',
              animation: 'infinite-texture-slide 14000ms linear infinite',
              top: '-50%',
              left: '-50%',
              transformOrigin: 'center',
              //   transform: 'skew(0deg, 342deg)',
              transform: 'rotate3d(-0.5, -0.2, 0.5, 336deg)',
              transition: 'background 500ms ease',
            } as CSSProperties
          }
        ></div>

        <div
          style={{
            position: 'absolute',
            display: 'block',
            top: -9,
            right: -9,
            width: 'var(--triangle-size)',
            height: 'var(--triangle-size)',
            color: 'var(--color-background)',
            filter: 'drop-shadow(0 9px 7px rgb(0 0 0 / 0.05))',
          }}
        >
          <svg
            id="svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            display="block"
          >
            <path
              strokeLinecap="butt"
              strokeLinejoin="miter"
              strokeWidth={0}
              d="
                M 31 1 
                L 31 18
                L 1 1 
                Z
            "
              stroke="currentColor"
              fill="currentColor"
            ></path>
          </svg>
        </div>

        <div
          style={{
            position: 'absolute',
            display: 'block',
            bottom: -9,
            left: -9,
            width: 'var(--triangle-size)',
            height: 'var(--triangle-size)',
            color: 'var(--color-background)',
            filter: 'drop-shadow(0 9px 7px rgb(0 0 0 / 0.05))',
          }}
        >
          <svg
            id="svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            display="block"
          >
            <path
              strokeLinecap="butt"
              strokeLinejoin="miter"
              strokeWidth={0}
              d="
                M 1 31 
                L 1 13
                L 31 31 
                Z
            "
              stroke="currentColor"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </div>
    </>
  )
}

export { TileBackground }
