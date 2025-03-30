import { NextPageExtended } from '@/pages/_app'
import type { GetStaticProps, InferGetStaticPropsType } from 'next'
import { StyledSection } from '../components/Layout'
import { Position, getAllPositionsData } from '../lib/resumePositions'
import { typography } from '../styles/typography'

type ResumePageProps = {
  data: {
    positions: Position[]
  }
}

const ResumePositionsContainer = ({ ...props }) => (
  <section
    style={{
      display: 'flex',
      flexFlow: 'row wrap',
      justifyContent: 'space-around',
      margin: '30px 0 135px',
    }}
    {...props}
  />
)

const CurrentPositionWrapper = ({ ...props }) => (
  <div
    style={{ display: 'flex', flexFlow: 'column nowrap', margin: '3px' }}
    {...props}
  />
)

const positionTitleStyles = {
  margin: 0,
  textAlign: 'center',
  fontFamily: typography.dosis.fontFamily,
  fontWeight: typography.dosis.weights.light,
}

const CurrentPositionTitle = ({ ...props }) => (
  <h1 style={{ ...{ positionTitleStyles }, fontSize: '2.3rem' }} {...props}>
    {props.children}
  </h1>
)

const HiddenPositionTitle = ({ ...props }) => (
  <span
    style={{
      visibility: 'hidden',
      display: 'block',
      position: 'absolute',
      width: 0,
      height: 0,
      lineHeight: 0,
    }}
    {...props}
  />
)

const PositionHorizontalLine = ({ ...props }) => (
  <hr
    style={{
      background: 'var(--color-primary)',
      borderRadius: '10px',
      width: '100%',
      height: '2px',
    }}
    {...props}
  />
)

const positionLinkStyles = {
  display: 'block',
  transition: 'opacity ease-in-out 0.15s',

  '&:hover,  &:focus,  &:active': {
    opacity: 0.73,
  },
}

const CurrentPositionLink = ({ ...props }) => (
  <a style={{ ...{ positionLinkStyles }, maxWidth: '450px' }} {...props}>
    {props.children}
  </a>
)

const PositionImage = ({ ...props }) => (
  // eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
  <img style={{ width: '100%', height: 'auto', padding: '0 2px' }} {...props} />
)

const CurrentPosition = ({ position }: { position: Position }) => {
  return (
    <CurrentPositionWrapper>
      <CurrentPositionTitle>
        I&apos;m Currently Working At{' '}
        <HiddenPositionTitle>{position.title}</HiddenPositionTitle>
      </CurrentPositionTitle>
      <PositionHorizontalLine />
      <CurrentPositionLink
        title={position.title}
        href={position.external_link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <PositionImage src={position.thumbnail.url} alt={position.alt_text} />
      </CurrentPositionLink>
    </CurrentPositionWrapper>
  )
}

const PreviousPositionsWrapper = ({ ...props }) => (
  <div
    style={{
      padding: 0,
    }}
    {...props}
  />
)

const PreviousPositionsTitle = ({ ...props }) => (
  <h1 style={{ ...{ positionTitleStyles }, fontSize: '2rem' }} {...props}>
    {props.children}
  </h1>
)

const PreviousPositionsList = ({ ...props }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(200px, 1fr))',
      justifyItems: 'center',
    }}
    {...props}
  />
)

const PreviousPositions = ({
  previousPositions,
}: {
  previousPositions: Position[]
}) => {
  return (
    <PreviousPositionsWrapper>
      <PreviousPositionsTitle>
        Where I&apos;ve Previously Worked
      </PreviousPositionsTitle>
      <PositionHorizontalLine />
      <PreviousPositionsList>
        {previousPositions.map(position => {
          return <PreviousPosition key={position.id} position={position} />
        })}
      </PreviousPositionsList>
    </PreviousPositionsWrapper>
  )
}

const PreviousPositionLink = ({ ...props }) => (
  <a style={{ ...{ positionLinkStyles }, width: '100%' }} {...props}>
    {props.children}
  </a>
)

const PreviousPosition = ({ position }: { position: Position }) => {
  return (
    <div>
      <HiddenPositionTitle>{position.title}</HiddenPositionTitle>
      <PreviousPositionLink
        title={position.title}
        href={position.external_link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <PositionImage src={position.thumbnail.url} alt={position.alt_text} />
      </PreviousPositionLink>
    </div>
  )
}

export const getStaticProps: GetStaticProps<ResumePageProps> = async () => {
  const positionsData = await getAllPositionsData()

  return {
    props: {
      data: {
        positions: positionsData,
      },
    },
  }
}

const Resume: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  const { positions } = data

  return (
    <StyledSection>
      <ResumePositionsContainer>
        <CurrentPosition position={positions[0]} />
      </ResumePositionsContainer>

      <PreviousPositions previousPositions={positions.slice(1)} />
    </StyledSection>
  )
}

Resume.backButtonLink = '/'

export default Resume
