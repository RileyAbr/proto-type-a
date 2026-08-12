'use client'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import React from 'react'
import ReactTilt from 'react-parallax-tilt'

export function Tilt({
  children,
  maxAngleX = 1,
  maxAngleY = 1,
}: {
  children: React.ReactNode
  maxAngleX?: number
  maxAngleY?: number
}) {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <ReactTilt
      tiltEnable={!prefersReducedMotion}
      trackOnWindow={true}
      tiltMaxAngleX={maxAngleX}
      tiltMaxAngleY={maxAngleY}
      gyroscope={true}
      perspective={1000}
      style={{ width: '100%', height: '100%' }}
    >
      {children}
    </ReactTilt>
  )
}
