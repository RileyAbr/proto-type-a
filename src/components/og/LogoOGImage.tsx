import { BaseOGImage } from '@/components/og/BaseOGImage'
import { RileyLogo } from '@/components/RileyLogo'

export const LogoOGImage = async () => {
  return await BaseOGImage({
    children: (
      <>
        <style>
          {`
            :root {
                --triangle-edge-height: 120px;
            }

            * {
                box-sizing: border-box;
            }

            .background-triangle-bar {
                position: relative;
                width: 100%;
                height: calc(var(--triangle-edge-height) * 0.7);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                background-color: var(--color-black);
                z-index: 3;
            }

            .background-triangle {
                position: relative;
                display: flex;
                width: 100%;
                height: var(--triangle-edge-height);
                background-image: linear-gradient(45deg, var(--color-black) 25%, transparent 25%), linear-gradient(315deg, var(--color-black) 25%, transparent 25%);
                background-size: var(--triangle-edge-height) 100% ;
                background-position: 0 0;
            }

            .logo-container {
                position: absolute;
                top: 17%;
                padding-inline: 13%;
                z-index: 20;
            }
        `}
        </style>

        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div className="logo-container">
            <RileyLogo />
          </div>

          <div
            style={{
              flex: 1,
              position: 'relative',
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'end',
            }}
          >
            <div className="background-triangle"></div>
            <div className="background-triangle-bar"></div>
          </div>
        </div>
      </>
    ),
  })
}
