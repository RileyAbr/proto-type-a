import clsx from 'clsx'
import styles from './TextArea.module.css'

export function TextArea(props: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      {...props}
      className={clsx(styles['text-area'], props.className)}
    />
  )
}
