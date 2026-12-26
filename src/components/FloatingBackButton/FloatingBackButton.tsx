'use client'

import { Link } from '@/components/Link'
import { usePathname } from 'next/navigation'
import { useState, ViewTransition } from 'react'
import styles from './floating-back-button.module.css'

export function FloatingBackButton() {
  const pathName = usePathname()

  const [show, setShow] = useState(false)

  const previousPath = pathName
    ? pathName.split('/').at(-2) !== undefined &&
      pathName.split('/').at(-2) !== ''
      ? '/' + pathName.split('/').at(-2)
      : '/'
    : '/'

  return (
    // <>
    //   <button
    //     style={{ position: 'absolute', top: '20vh', left: '20vw' }}
    //     onClick={() => {
    //       startTransition(() => {
    //         setShow(!show)
    //       })
    //     }}
    //   >
    //     Show
    //   </button>

    //   {show && (
    <ViewTransition name="floating-back-button-spin">
      <div className={styles['back-button-container']}>
        <Link
          href={previousPath}
          className={`${styles['back-button']} active-click-shake focus-visible-outline`}
        >
          <span className={styles['back-button-arrow']}>👈</span> Back
        </Link>
      </div>
    </ViewTransition>
    //   )}
    // </>
  )
}

/**
 * Used as a placeholder for View Transitions on pages where the back button isn't used
 */
export function FloatingBackButtonPlaceholder() {
  return (
    <ViewTransition name="floating-back-button-spin">
      <div
        className={`${styles['back-button-container']} ${styles['back-button-container-placeholder']}`}
        aria-hidden="true"
      >
        <div className={styles['back-button']}></div>
      </div>
    </ViewTransition>
  )
}
