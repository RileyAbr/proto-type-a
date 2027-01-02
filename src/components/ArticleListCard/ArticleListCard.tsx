import { DateComponent } from '@/components/Date/Date'
import { Link } from '@/components/Link'
import { Heading2, Paragraph } from '@/components/Typography/Typography'
import Image from 'next/image'
import styles from './article-list-card.module.css'

export function ArticleListCard({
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
      className={`card-double-border card-list-item-link ${styles['article-list-card-link']} active-click-shake focus-visible-outline`}
      transitionTypes={['nav-forward']}
    >
      <article
        className={`card-double-border-content ${styles['article-list-card']}`}
      >
        <figure className={`${styles['article-list-card-figure']}`}>
          {thumbnail ? (
            <Image
              src={thumbnail.src}
              alt={title}
              width={400}
              height={225}
              className={`${styles['article-list-card-thumbnail']}`}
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
          <div className={styles['article-list-card-meta']}>
            <Heading2
              className={`card-list-item-title ${styles['article-list-card-title']}`}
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
