import clsx from 'clsx'
import styles from './tags.module.css'

export function Tags({
  tags,
  className,
}: {
  tags: { key: string; label: string }[]
  className?: string
}) {
  return (
    <div className={clsx(styles['tags'], className)}>
      {tags.map(tag => (
        <span key={tag.key} className={styles['tag']}>
          {tag.label}
        </span>
      ))}
    </div>
  )
}
