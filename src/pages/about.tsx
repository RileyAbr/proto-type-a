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

// const AboutTitle = styled.h1({
//   marginTop: '3rem',
//   marginBottom: 0,
//   fontFamily: headerFontFamily,
//   fontWeight: 300,
//   fontSize: '8rem',
// })

// const AboutParagraph = styled.p({
//   marginTop: 0,
//   marginBottom: '1rem',
//   fontSize: '2rem',
// })

// const AboutA11yLink = styled.a({
//   textDecoration: `solid underline ${theme.color.purple}`,
//   textDecorationStyle: 'solid',
//   textDecorationLine: 'underline',
//   textDecorationColor: theme.color.white,

//   '&:hover': {
//     color: colors.purple,
//     textDecorationColor: theme.color.purple,
//     cursor: 'help',
//   },
// })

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

About.backButtonLink = '/'

export default About
