import { DateComponent } from '@/components/Date'
import { Tags } from '@/components/Tags'
import { Heading2, Paragraph } from '@/components/Typography'
import { getAllProjectListItems } from '@/lib/portfolioProjects'
import Image from 'next/image'
import Link from 'next/link'

export default async function Projects() {
  const allProjectsData = await getAllProjectListItems()

  return (
    <>
      <h1 id="projects-heading" className="visually-hidden-accessible">
        Projects
      </h1>

      <section aria-labelledby="projects-heading" className="card-list">
        {allProjectsData.map((project, i) => (
          <Link
            href={`projects/${project.slug}`}
            key={project.slug}
            className="card-transparent-border card-list-item-link active-click-shake focus-visible-outline"
          >
            <div
              role="presentation"
              className="card-transparent-border-colorize-layer"
            />

            <article className="card-list-item">
              <figure className="card-list-item-figure">
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail.url}
                    alt={project.title}
                    width={400}
                    height={250}
                    className="card-list-thumbnail"
                    loading={i < 4 ? 'eager' : 'lazy'}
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
                  tags={project.tech_used.map(tech => ({
                    key: tech.slug,
                    label: tech.title,
                  }))}
                />
              </div>
            </article>
          </Link>
        ))}
      </section>
    </>
  )
}
