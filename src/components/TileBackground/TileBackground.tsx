import styles from './tile-background.module.css'

function TileBackground() {
  return (
    <>
      <div className={styles['site-background']}>
        <div className={styles['site-background-tiles-pattern']} />
      </div>
    </>
  )
}

export { TileBackground }
