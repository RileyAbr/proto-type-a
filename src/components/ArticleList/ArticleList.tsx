import clsx from 'clsx'
import { JSX } from 'react'
import styles from './article-list.module.css'

export function ArticleList({
  children,
  ...props
}: JSX.IntrinsicElements['section']) {
  return (
    <section {...props} className={clsx(styles['article-list-container'])}>
      <div className={styles['article-list']}>{children}</div>
    </section>
  )
}
