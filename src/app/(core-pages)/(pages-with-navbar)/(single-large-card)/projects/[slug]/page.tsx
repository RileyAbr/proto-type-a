import { DateComponent } from '@/components/Date/Date'
import { ExternalArrowIcon } from '@/components/icons/ExternalArrowIcon'
import { LinkIcon } from '@/components/icons/Linkcon'
import { Link } from '@/components/Link'
import { MarkdownComponentLibrary } from '@/components/markdown-components/MarkdownComponentLibrary'
import { Tags } from '@/components/Tags/Tags'
import { Heading1 } from '@/components/Typography/Typography'
import { getAllProjectsSlugs, getProject } from '@/lib/portfolioProjects'
import { Metadata, ResolvingMetadata } from 'next'
import { MDXRemote } from 'next-mdx-remote-client/rsc'
import Image from 'next/image'
import styles from './project.module.css'

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: ProjectPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const slug = (await params).slug
  // fetch post information
  const project = await getProject(slug)

  return {
    title: project.title,
    description: project.description,
  }
}

export async function generateStaticParams() {
  const allProjectsSlugs = await getAllProjectsSlugs()

  return allProjectsSlugs
}

export default async function Project({ params }: ProjectPageProps) {
  const { slug } = await params

  const project = await getProject(slug)

  return (
    <div>
      <header className={styles['project-header']}>
        {project.thumbnail ? (
          <figure className={styles['project-thumbnail-figure']}>
            <Image
              src={project.thumbnail.url}
              alt={project.teaser || ''}
              width={1280}
              height={720}
              loading="eager"
              className={styles['project-thumbnail']}
            />
          </figure>
        ) : (
          <div
            role="presentation"
            className={`card-list-item-thumbnail-placeholder ${styles['project-thumbnail-placeholder']}`}
          />
        )}

        <Heading1 className={styles['project-title']}>{project.title}</Heading1>

        <hr className={styles['project-header-divider']} />

        <div className={styles['project-meta-wrapper']}>
          <div className={styles['project-meta-left']}>
            <DateComponent datetime={project.date} />

            <div className={styles['project-meta-links']}>
              {project.external_link && (
                <Link
                  href={project.external_link}
                  className={`text-link ${styles['project-meta-link']}`}
                >
                  View
                  <ExternalArrowIcon
                    className={styles['project-meta-link-icon']}
                  />
                </Link>
              )}

              {project.source_link && (
                <Link
                  href={project.source_link}
                  className={`text-link ${styles['project-meta-link']}`}
                >
                  Source
                  <LinkIcon className={styles['project-meta-link-icon']} />
                </Link>
              )}
            </div>
          </div>

          <Tags
            className={styles['project-tags']}
            tags={project.tech_used.map(tech => ({
              key: tech.slug,
              label: tech.title,
            }))}
          />
        </div>
      </header>

      {project.description && (
        <MDXRemote
          source={project.description}
          components={MarkdownComponentLibrary}
        />
      )}

      {project.modal_media &&
        project.modal_media_type &&
        project.modal_media_type[0].slug === 'image' && (
          <img
            src={project.modal_media.url}
            alt={project.modal_media.alt || ''}
            className={`${styles['project-media']}`}
          />
        )}

      {project.modal_media &&
        project.modal_media_type &&
        project.modal_media_type[0].slug === 'video' && (
          <video
            src={project.modal_media.url}
            controls
            muted
            className={`${styles['project-media']}`}
          />
        )}
    </div>
  )
}
