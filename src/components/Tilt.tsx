'use client'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import React from 'react'
import ReactTilt from 'react-parallax-tilt'

export function Tilt({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <ReactTilt
      tiltEnable={!prefersReducedMotion}
      trackOnWindow={true}
      tiltMaxAngleX={1}
      tiltMaxAngleY={1}
      gyroscope={true}
      perspective={1000}
      style={{ width: '100%', height: '100%' }}
    >
      {children}
    </ReactTilt>
  )
}
