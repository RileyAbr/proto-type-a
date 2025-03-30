import { NextPageExtended } from '@/pages/_app'
import type { GetStaticProps, InferGetStaticPropsType } from 'next'
import ReactMarkdown from 'react-markdown'
import { StyledSection } from '../components/Layout'
import { getAboutData } from '../lib/aboutDescription'

type AboutPageProps = {
  data: {
    description: string
  }
}

export const getStaticProps: GetStaticProps<AboutPageProps> = async () => {
  const aboutData = await getAboutData()

  return {
    props: {
      data: {
        description: aboutData.description,
      },
    },
  }
}

const About: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  const { description } = data

  return (
    <StyledSection>
      <ReactMarkdown
        components={{
          h1({ ...props }) {
            return <h1 {...props}>{props.children}</h1>
          },
          p({ ...props }) {
            return <p {...props} />
          },
          a({ ...props }) {
            return <a {...props}>{props.children}</a>
          },
        }}
      >
        {description}
      </ReactMarkdown>
    </StyledSection>
  )
}

About.thinLayout = true
About.backButtonLink = '/'

export default About
