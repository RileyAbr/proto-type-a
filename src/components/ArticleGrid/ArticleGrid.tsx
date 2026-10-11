import { JSX } from 'react'
import styles from './article-grid.module.css'

export function ArticleGrid({
  children,
  ...props
}: JSX.IntrinsicElements['section']) {
  return (
    <section {...props} className={styles['article-grid-container']}>
      <div className={styles['article-grid']}>{children}</div>
    </section>
  )
}
