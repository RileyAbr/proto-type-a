import { getAboutData } from '@/lib/aboutDescription'
import ReactMarkdown from 'react-markdown'

export default async function Home() {
  const aboutData = await getAboutData()
  const { description } = aboutData

  return (
    <div>
      <ReactMarkdown
        components={{
          h1(props) {
            return (
              <h1
                {...props}
                node={undefined}
                style={{
                  fontFamily: 'var(--font-dosis)',
                  fontSize: '6rem',
                }}
              >
                {props.children}
              </h1>
            )
          },
          p(props) {
            return (
              <p
                {...props}
                node={undefined}
                style={{
                  marginBlock: '1rem',
                  fontSize: '2rem',
                  textWrap: 'pretty',
                }}
              />
            )
          },
          a(props) {
            return (
              <a {...props} node={undefined}>
                {props.children}
              </a>
            )
          },
          ul(props) {
            return (
              <ul
                {...props}
                node={undefined}
                style={{
                  fontSize: '1.75rem',
                  textWrap: 'pretty',
                }}
              />
            )
          },
        }}
      >
        {description}
      </ReactMarkdown>
    </div>
  )
}
