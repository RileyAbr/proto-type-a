import clsx from 'clsx'

function DateComponent({
  datetime,
  className,
}: {
  datetime: string | Date
  className?: string
}) {
  return (
    <time
      dateTime={new Date(datetime).toISOString().split('T')[0]}
      className={clsx('datetime', className)}
    >
      {new Date(datetime).toISOString().split('T')[0]}
    </time>
  )
}

export { DateComponent }
