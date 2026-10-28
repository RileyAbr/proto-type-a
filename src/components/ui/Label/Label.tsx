import clsx from 'clsx'
import React from 'react'
import styles from './Label.module.css'

export function Label(
  props: React.ComponentProps<'label'> &
    Pick<React.ComponentProps<'label'>, 'htmlFor'>,
) {
  return <label {...props} className={clsx(styles['label'], props.className)} />
}
