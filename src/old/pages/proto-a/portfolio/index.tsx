import {
  NavPreviewLayout,
  NavPreviewMedia,
  NavPreviewScrollItems,
} from '@/components/old/Layout'
import { NavItem } from '@/components/old/Nav'
import {
  ProjectListItem,
  getAllProjectListItems,
} from '@/lib/portfolioProjects'
import { NextPageExtended } from '@/old/pages/_app'
import type { GetStaticProps, InferGetStaticPropsType } from 'next'
import Head from 'next/head'
import { useState } from 'react'

type PortfolioPageProps = {
  data: {
    projectList: ProjectListItem[]
  }
}

export const getStaticProps: GetStaticProps<PortfolioPageProps> = async ({
  params,
}) => {
  const projectListData = await getAllProjectListItems()

  return {
    props: {
      data: {
        projectList: projectListData,
      },
    },
  }
}

const Portfolio: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  const { projectList } = data
  const [selectedProject, setSelectedProject] = useState<ProjectListItem>(
    projectList[0],
  )

  return (
    <NavPreviewLayout>
      <Head>
        <title>Riley Abrahamson - Portfolio</title>
      </Head>

      <h1 className="visually-hidden-accessible">Portfolio</h1>

      <NavPreviewScrollItems>
        {projectList.map(projectListItem => (
          <NavItem
            key={projectListItem.slug}
            text={projectListItem.title}
            href={`/portfolio/${projectListItem.slug}`}
            selected={selectedProject.slug === projectListItem.slug}
            onFocusCallback={() => setSelectedProject(projectListItem)}
          />
        ))}
      </NavPreviewScrollItems>

      <NavPreviewMedia
        title={selectedProject.title}
        cardImage={{
          src: selectedProject.thumbnail.url,
          alt: selectedProject.teaser,
        }}
        insetTextComponent={
          <>
            <div>{selectedProject.date}</div>
            <div>{selectedProject.teaser}</div>
          </>
        }
        cardContentComponent={
          <ul
            style={{
              display: 'block',
              marginBlock: '2rem',
              fontSize: '1.5rem',
              listStyleType: 'none',
            }}
          >
            {selectedProject.tech_used.map(tech => (
              <li style={{ marginBottom: '0.5rem' }} key={tech.slug}>
                {tech.title}
              </li>
            ))}
          </ul>
        }
      />
    </NavPreviewLayout>
  )
}

Portfolio.backButtonLink = '/'

export default Portfolio
