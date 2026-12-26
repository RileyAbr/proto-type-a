import { MarkdownH1 } from '@/components/markdown-components/base/MarkdownTypography'
import { MarkdownComponentLibrary } from '@/components/markdown-components/MarkdownComponentLibrary'
import { Ul } from '@/components/Typography/Typography'
import { getAboutData } from '@/lib/aboutDescription'
import { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote-client/rsc'
import styles from './about.module.css'

export const metadata: Metadata = {
  title: 'About',
}

export default async function AboutPage() {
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
                <MarkdownH1 {...props} className={styles['about-heading']}>
                  {props.children}
                </MarkdownH1>
              )
            },
            ul(props) {
              return <Ul {...props} className={styles['about-lists']} />
            },
          },
        }}
      />
    </div>
  )
}
