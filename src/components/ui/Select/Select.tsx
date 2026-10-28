import clsx from 'clsx'
import styles from './Select.module.css'

export function Select(props: React.ComponentProps<'select'>) {
  return (
    <select {...props} className={clsx(styles['select'], props.className)} />
  )
}
