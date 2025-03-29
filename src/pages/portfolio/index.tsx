import {
  NavPreviewLayout,
  NavPreviewMedia,
  NavPreviewScrollItems,
} from '@/components/Layout'
import { NavItem } from '@/components/Nav'
import {
  ProjectListItem,
  getAllProjectListItems,
} from '@/lib/portfolioProjects'
import { NextPageExtended } from '@/pages/_app'
import type { GetStaticProps, InferGetStaticPropsType } from 'next'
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

const ProjectNavItem = ({
  projectListItem,
  onFocusCallback,
  onActivatedCallback,
}: {
  projectListItem: ProjectListItem
  onFocusCallback?: (url: string | null) => void
  onActivatedCallback?: (activated: boolean) => void
}) => {
  return (
    <NavItem
      text={projectListItem.title}
      href={`/portfolio/${projectListItem.id}`}
      onFocusCallback={onFocusCallback}
      onActivatedCallback={onActivatedCallback}
    />
  )
}

const Portfolio: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  const { projectList } = data
  const [hoveredProject, setHoveredProject] = useState<ProjectListItem>(
    projectList[0],
  )

  return (
    <>
      <h1 className="visually-hidden-accessible">Portfolio</h1>

      <NavPreviewLayout>
        <NavPreviewScrollItems>
          {projectList.map(projectListItem => (
            <ProjectNavItem
              key={projectListItem.id}
              projectListItem={projectListItem}
              onFocusCallback={() => setHoveredProject(projectListItem)}
            />
          ))}
        </NavPreviewScrollItems>

        <NavPreviewMedia>
          <section className="preview-media-card-wrapper">
            <h2 className="preview-media-card-title">{hoveredProject.title}</h2>

            <div className="preview-media-card">
              <div className="preview-media-card-inset-border-column">
                <div className="preview-media-card-angle preview-media-card-angle-top" />
                <div className="preview-media-card-inset-border">
                  {hoveredProject.teaser}
                </div>
                <div className="preview-media-card-angle preview-media-card-angle-bottom" />
              </div>

              <div className="preview-media-card-content">
                <figure
                  style={{
                    position: 'relative',
                    width: '100%',
                    margin: 0,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hoveredProject.thumbnail.url}
                    alt={hoveredProject.teaser}
                    className={`preview-media-card-image`}
                  />
                </figure>

                <div>
                  <ul
                    style={{
                      display: 'block',
                      marginBlock: '2rem',
                      fontSize: '1.5rem',
                      listStyleType: 'none',
                    }}
                  >
                    {hoveredProject.tech_used.map(tech => (
                      <li style={{ marginBottom: '0.5rem' }} key={tech.slug}>
                        {tech.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </NavPreviewMedia>
      </NavPreviewLayout>
    </>
  )
}

Portfolio.backButtonLink = '/'

export default Portfolio
