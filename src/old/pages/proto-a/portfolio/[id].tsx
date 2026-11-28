import { getAllProjects, getProject, Project } from '@/lib/portfolioProjects'
import { NextPageExtended } from '@/old/pages/_app'

import { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next'
import { ParsedUrlQuery } from 'querystring'

type PortfolioProjectPageProps = {
  data: {
    project: Project
  }
}

interface PortfolioPageParams extends ParsedUrlQuery {
  slug: string
}

export const getStaticPaths: GetStaticPaths = async () => {
  const allProjectsData = await getAllProjects()

  const paths = allProjectsData.map(project => ({
    params: {
      slug: project.slug,
      id: project.slug,
    },
  }))

  return {
    paths,
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps<
  PortfolioProjectPageProps
> = async ({ params }) => {
  if (!params) {
    return {
      notFound: true,
    }
  }

  if (!params.slug) {
    return { notFound: true }
  }

  const { slug } = params as PortfolioPageParams
  const projectData = await getProject(slug)

  return {
    props: {
      data: {
        project: projectData,
      },
    },
  }
}

const PortfolioProjectDetails = ({ project }: { project: Project }) => (
  <article>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={project.thumbnail.url}
      alt={project.title}
      style={{ maxWidth: '100%' }}
    />
    <h1 style={{ fontSize: '3rem', margin: 0 }}>{project.title}</h1>
    <time dateTime={project.date}>{project.date}</time>

    <h2>{project.teaser}</h2>

    <div>
      {project.tech_used.map(tech => (
        <span key={tech.title}>
          <em>{tech.title}</em> -{' '}
        </span>
      ))}
    </div>
    <br />

    <div>{project.description}</div>

    {project.external_link && <a href={project.external_link}>External Link</a>}
    <br />
    {project.source_link && <a href={project.source_link}>Source Link</a>}
  </article>
)

const PortfolioProject: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  const { project } = data

  return (
    <div>
      <PortfolioProjectDetails project={project} />
    </div>
  )
}

PortfolioProject.backButtonLink = '/portfolio'

export default PortfolioProject
