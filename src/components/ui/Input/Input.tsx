import clsx from 'clsx'
import styles from './Input.module.css'

export function Input(props: React.ComponentProps<'input'>) {
  return <input {...props} className={clsx(styles['input'], props.className)} />
}
