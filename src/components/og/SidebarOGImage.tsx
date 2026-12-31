import { BaseOGImage } from '@/components/og/BaseOGImage'
import { RileyLogo } from '@/components/RileyLogo'

export const SidebarOGImage = async ({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) => {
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
                height: 100%;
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
                height: 100%;
                background-image: linear-gradient(135deg, var(--color-black) 25%, transparent 25%), linear-gradient(45deg, var(--color-black) 25%, transparent 25%);
                background-size: 100% var(--triangle-edge-height);
                background-position: 0 0;
            }

            .logo-container {
                position: absolute;
                top: calc(var(--border-edge-width) * 2.5);
                right: calc(var(--border-edge-width) * 2.5);
                width: 12%;
                height: auto;
                z-index: 20;
            }

            .text-container {
                flex: 3;
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: start;
                justify-content: center;
                gap: 8px;
                width: 100%;
                height: 100%;
                margin: 48;
                margin-left: 12;
                padding: 24;
                padding-left: 0;

                h1 {
                    margin: 0;
                    font-family: Heading;
                    font-size: 128px;
                    text-align: left;
                    color: var(--color-white);
                }

                h1:not(:has(+ p)) {
                    font-size: 200px;
                }
                
                p {
                    display: flex;
                    margin: 0;
                    font-family: Body;
                    font-size: 38px;
                    text-align: left;
                    text-wrap: pretty;
                    color: var(--color-white);
                }
            }
        `}
        </style>

        <div className="logo-container">
          <RileyLogo />
        </div>

        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div
            style={{
              flex: 1,
              position: 'relative',
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'left',
              marginRight: -24,
            }}
          >
            <div className="background-triangle-bar"></div>
            <div className="background-triangle"></div>
          </div>

          <div className="text-container">
            <h1>{title}</h1>

            {subtitle && <p>{subtitle}</p>}
          </div>
        </div>
      </>
    ),
  })
}
