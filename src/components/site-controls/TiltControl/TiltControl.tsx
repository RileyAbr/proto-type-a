'use client'

import { AngleButton } from '@/components/AngleButton/AngleButton'

export function TiltControl({ className }: { className: string }) {
  return (
    <AngleButton className={className} onClick={() => console.log('Hello!')}>
      <span
        style={{
          display: 'block',
          width: '1.75rem',
          height: '1.75rem',
          aspectRatio: 1,
        }}
      >
        🪞
      </span>
    </AngleButton>
  )
}
