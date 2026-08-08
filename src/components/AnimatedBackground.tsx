'use client'

import { useState } from 'react'

function AnimatedBackground() {
  const [enableBackground, setEnableBackground] = useState(true)

  return (
    <>
      {enableBackground && (
        <video
          style={{
            position: 'fixed',
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            backgroundSize: 'cover',
            zIndex: -1,
          }}
          preload="metadata"
          playsInline
          loop
          muted
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src="/MainMenuLoop720p24fps.webm" />
        </video>
      )}

      <div style={{ position: 'absolute', left: 4, bottom: 4 }}>
        <label className="checkbox-label" htmlFor="enableBackground">
          <input
            className="checkbox"
            id="enableBackground"
            name="enableBackground"
            type="checkbox"
            onChange={e => {
              setEnableBackground(e.target.checked)
            }}
            defaultChecked={enableBackground}
          />
          Enable Example Background
        </label>
      </div>
    </>
  )
}

export { AnimatedBackground }
