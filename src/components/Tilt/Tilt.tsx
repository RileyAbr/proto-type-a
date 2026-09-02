'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import React from 'react'
import ReactTilt from 'react-parallax-tilt'
import styles from './tilt.module.css'

export function Tilt({
  children,
  maxAngleX = 1,
  maxAngleY = 1,
}: {
  children: React.ReactNode
  maxAngleX?: number
  maxAngleY?: number
}) {
  // Assignment and prefers-reduced-motion handled in the <TiltControl/> component
  const [enableTiltSetting] = useLocalStorage('enable-tilt', true)

  return (
    <ReactTilt
      tiltEnable={enableTiltSetting}
      trackOnWindow={true}
      tiltMaxAngleX={maxAngleX}
      tiltMaxAngleY={maxAngleY}
      gyroscope={false}
      reset={false}
      perspective={1000}
      className={styles['tilt-component']}
    >
      {children}
    </ReactTilt>
  )
}
