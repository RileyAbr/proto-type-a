import { ArticleGrid } from '@/components/ArticleGrid/ArticleGrid'
import { ArticleGridCard } from '@/components/ArticleGridCard/ArticleGridCard'
import {
  Em,
  Heading2,
  Paragraph,
  Strong,
} from '@/components/Typography/Typography'
import { getAllProjectListItems } from '@/lib/portfolioProjects'
import { Metadata } from 'next'
import styles from './projects.module.css'

export const metadata: Metadata = {
  title: 'Projects',
}

const modernSplitDate = new Date('2021-07-01')

export default async function Projects() {
  const allProjectsData = await getAllProjectListItems()

  const modernProjects = allProjectsData.filter(
    project => new Date(project.date) > modernSplitDate,
  )
  const studentProjects = allProjectsData.filter(
    project => new Date(project.date) < modernSplitDate,
  )

  return (
    <>
      <h1 id="projects-heading" className="visually-hidden-accessible">
        Projects
      </h1>

      <ArticleGrid aria-labelledby="projects-heading">
        {modernProjects.map((project, i) => (
          <ArticleGridCard
            key={project.slug}
            href={`projects/${project.slug}`}
            title={project.title}
            teaser={project.teaser}
            date={project.date}
            thumbnail={
              project.thumbnail
                ? {
                    src: project.thumbnail.url,
                    alt: project.title,
                    loading: i <= 4 ? 'eager' : 'lazy',
                  }
                : undefined
            }
          ></ArticleGridCard>
        ))}

        <div
          className={`card-double-border ${styles['projects-old-disclaimer-container']}`}
        >
          <aside className="card-double-border-content">
            <Heading2 className={styles['projects-old-disclaimer-heading']}>
              <span
                className={styles['projects-old-disclaimer-heading-decorator']}
              >
                🚨
              </span>{' '}
              HEADS UP{' '}
              <span
                className={styles['projects-old-disclaimer-heading-decorator']}
              >
                🚨
              </span>
            </Heading2>

            <Paragraph className={styles['projects-old-disclaimer-paragraph']}>
              Everything beyond this point are{' '}
              <Strong>
                <Em>old</Em>
              </Strong>{' '}
              student projects. Most of them aren't very great, but I believe
              it's important to always remember where you started! Proceed at
              your own peril! 🤪
            </Paragraph>
          </aside>
        </div>

        {studentProjects.map((project, i) => (
          <ArticleGridCard
            key={project.slug}
            href={`projects/${project.slug}`}
            title={project.title}
            teaser={project.teaser}
            date={project.date}
            thumbnail={
              project.thumbnail
                ? {
                    src: project.thumbnail.url,
                    alt: project.title,
                    loading: i <= 4 ? 'eager' : 'lazy',
                  }
                : undefined
            }
          ></ArticleGridCard>
        ))}
      </ArticleGrid>
    </>
  )
}
