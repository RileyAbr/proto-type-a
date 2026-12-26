import { ViewTransition } from 'react'
import styles from './background-triangle-edge.module.css'

export function BackgroundTriangleEdge() {
  return (
    <div role="presentation" className={styles['background-triangle-edge']} />
  )
}

export function HeaderBackgroundTriangleEdge() {
  return (
    <ViewTransition name={'header-triangle-edge'}>
      <BackgroundTriangleEdge />
    </ViewTransition>
  )
}
