import { ArticleGrid } from '@/components/ArticleGrid/ArticleGrid'
import { DateComponent } from '@/components/Date/Date'
import { Tags } from '@/components/Tags/Tags'
import { Heading2, Paragraph } from '@/components/Typography/Typography'
import { getAllProjectListItems } from '@/lib/portfolioProjects'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './projects.module.css'

export const metadata: Metadata = {
  title: 'Projects',
}

export default async function Projects() {
  const allProjectsData = await getAllProjectListItems()

  return (
    <>
      <h1 id="projects-heading" className="visually-hidden-accessible">
        Projects
      </h1>

      <ArticleGrid aria-labelledby="projects-heading">
        {allProjectsData.map((project, i) => (
          <Link
            href={`projects/${project.slug}`}
            key={project.slug}
            className="card-double-border card-list-item-link active-click-shake focus-visible-outline"
          >
            <article
              className={`card-double-border-content ${styles['project-card']}`}
            >
              <figure className={styles['project-card-figure']}>
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail.url}
                    alt={project.title}
                    width={400}
                    height={250}
                    className={styles['project-card-thumbnail']}
                    loading={i <= 4 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <div
                    role="presentation"
                    className="card-list-item-thumbnail-placeholder"
                  />
                )}
              </figure>

              <div className="card-list-item-text">
                <div>
                  <Heading2 className="card-list-item-title">
                    {project.title}
                  </Heading2>
                  <DateComponent datetime={project.date} />
                </div>

                <Paragraph className="card-list-item-teaser">
                  {project.teaser ? project.teaser : ''}
                </Paragraph>

                <Tags
                  className="card-list-tags"
                  tags={project.tech_used.map(tech => ({
                    key: tech.slug,
                    label: tech.title,
                  }))}
                />
              </div>
            </article>
          </Link>
        ))}
      </ArticleGrid>
    </>
  )
}
