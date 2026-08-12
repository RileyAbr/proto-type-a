import clsx from 'clsx'

export function Tags({
  tags,
  className,
}: {
  tags: { key: string; label: string }[]
  className?: string
}) {
  return (
    <div className={clsx('tags', className)}>
      {tags.map(tag => (
        <span key={tag.key} className="tag">
          {tag.label}
        </span>
      ))}
    </div>
  )
}
