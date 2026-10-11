import clsx from 'clsx'
import styles from './date.module.css'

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
      className={clsx(styles['datetime'], className)}
    >
      {new Date(datetime).toISOString().split('T')[0]}
    </time>
  )
}

export { DateComponent }
