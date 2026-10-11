import { MarkdownH1 } from '@/components/markdown-components/base/MarkdownTypography'
import { MarkdownComponentLibrary } from '@/components/markdown-components/MarkdownComponentLibrary'
import { Ul } from '@/components/Typography/Typography'
import { getAboutData } from '@/lib/aboutDescription'
import { MDXRemote } from 'next-mdx-remote-client/rsc'

export default async function Home() {
  const aboutData = await getAboutData()
  const { description } = aboutData

  return (
    <div>
      <MDXRemote
        source={description}
        components={{
          ...MarkdownComponentLibrary,
          ...{
            h1(props) {
              return (
                <MarkdownH1
                  {...props}
                  style={{
                    fontSize: '6rem',
                  }}
                >
                  {props.children}
                </MarkdownH1>
              )
            },
            ul(props) {
              return <Ul {...props} className="about-lists" />
            },
          },
        }}
      />
    </div>
  )
}
