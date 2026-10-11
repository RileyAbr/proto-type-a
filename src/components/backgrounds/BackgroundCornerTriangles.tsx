import { CSSProperties } from 'react'

export function BackgroundCornerTriangles() {
  return (
    <>
      <div
        style={
          {
            position: 'absolute',
            display: 'block',
            top: -9,
            right: -9,
            width: 'var(--triangle-size)',
            height: 'var(--triangle-size)',
            color: 'var(--color-black)',
            filter: 'drop-shadow(0 9px 7px rgb(0 0 0 / 0.05))',
            '--triangle-size': '280px',
          } as CSSProperties
        }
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
        style={
          {
            position: 'absolute',
            display: 'block',
            bottom: -9,
            left: -9,
            width: 'var(--triangle-size)',
            height: 'var(--triangle-size)',
            color: 'var(--color-black)',
            filter: 'drop-shadow(0 9px 7px rgb(0 0 0 / 0.05))',
            '--triangle-size': '280px',
          } as CSSProperties
        }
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
    </>
  )
}
