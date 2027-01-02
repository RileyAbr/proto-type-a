import { DateComponent } from '@/components/Date/Date'
import { Link } from '@/components/Link'
import { Heading2, Paragraph } from '@/components/Typography/Typography'
import Image from 'next/image'
import styles from './article-grid-card.module.css'

export function ArticleGridCard({
  href,
  title,
  date,
  teaser,
  thumbnail,
}: {
  href: string
  title: string
  date: string
  teaser?: string
  thumbnail?: Pick<
    React.ComponentProps<typeof Image>,
    'src' | 'alt' | 'loading'
  >
}) {
  return (
    <Link
      href={href}
      className={`card-double-border card-list-item-link ${styles['article-grid-card-link']} active-click-shake focus-visible-outline`}
      transitionTypes={['nav-forward']}
    >
      <article
        className={`card-double-border-content ${styles['article-grid-card']}`}
      >
        <figure className={`${styles['article-grid-card-figure']}`}>
          {thumbnail ? (
            <Image
              src={thumbnail.src}
              alt={thumbnail.alt}
              width={400}
              height={250}
              className={styles['article-grid-card-thumbnail']}
              loading={thumbnail.loading}
            />
          ) : (
            <div
              role="presentation"
              className="card-list-item-thumbnail-placeholder"
            />
          )}
        </figure>

        <div className="card-list-item-text">
          <div className={styles['article-grid-card-meta']}>
            <Heading2
              className={`card-list-item-title ${styles['article-grid-card-title']}`}
            >
              {title}
            </Heading2>
            {date && <DateComponent datetime={date} />}
          </div>

          {teaser && (
            <Paragraph className="card-list-item-teaser">{teaser}</Paragraph>
          )}
        </div>
      </article>
    </Link>
  )
}
