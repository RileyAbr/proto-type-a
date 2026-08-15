import clsx from 'clsx'
import './AngleButton.css'

export function AngleButton(props: React.ComponentProps<'button'>) {
  return (
    <button
      {...props}
      className={clsx('angle-button focus-visible-outline', props.className)}
    >
      <span className="angle-button-inner">{props.children}</span>
    </button>
  )
}
