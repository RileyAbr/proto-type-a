import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import { useState } from 'react'
import { Project, getAllProjectsData } from '../lib/portfolioProjects'

type PortfolioPageProps = {
  data: {
    projects: Project[]
  }
}

// const PortfolioSection = styled.section({
//   maxWidth: 1200,
//   display: 'flex',
//   flexFlow: 'row wrap',
//   justifyContent: 'center',
//   marginTop: '30px',
//   marginInline: 'auto ',
//   marginBottom: 0,
//   paddingBottom: '2rem',
// })

// const ProjectOverlayContainer = styled.div(() => {
//   const theme = useTheme()

//   return {
//     position: 'relative',
//     // cursor: 'pointer',
//     width: '400px',
//     height: '250px',
//     backgroundColor: theme.color.white,
//   }
// })

// const ProjectOverlayImage = styled.img({
//   maxWidth: '100%',
//   height: 'auto',
//   display: 'block',
//   margin: 'auto',

//   [mq.base('765px')]: {
//     width: 'auto',
//     height: '100%',
//   },
// })

const PortfolioProject = ({ project }: { project: Project }) => {
  const [showModal, setShowModal] = useState(false)

  const swapModal = () => {
    setShowModal(!showModal)
  }

  return (
    <article>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.thumbnail.url} alt={project.title} />

        <div className="overlay-hover">
          <button
            className="overlay-description"
            onClick={() => {
              swapModal()
            }}
          >
            <span className="overlay-text">
              <strong>{project.title}</strong>
              <br></br>
              {project.teaser}
            </span>
          </button>
        </div>
      </div>

      {/* <PortfolioModal
        onClose={() => swapModal()}
        show={showModal}
        title={title}
        modalMediaType={project.modal_media_type}
        modalMediaPath={project.modal_media.url}
        techUsed={project.tech_used}
        externalLink={project.external_link}
        repoLink={project.source_link}
      >
        {project.description}
      </PortfolioModal> */}
    </article>
  )
}

export const getStaticProps: GetStaticProps<PortfolioPageProps> = async () => {
  const projects = await getAllProjectsData()

  return {
    props: {
      data: {
        projects: projects,
      },
    },
  }
}

const Portfolio: NextPage<InferGetStaticPropsType<typeof getStaticProps>> = ({
  data,
}) => {
  const { projects } = data

  return (
    <section>
      {projects.map(project => (
        <PortfolioProject key={project.id} project={project} />
      ))}
    </section>
  )
}

export default Portfolio
