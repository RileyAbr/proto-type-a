'use client'

import { AngleButton } from '@/components/AngleButton/AngleButton'
import { TiltIcon } from '@/components/icons/TiltIcon'
import './TiltControl.css'

export function TiltControl({ className }: { className: string }) {
  return (
    <AngleButton
      className={className}
      onClick={() => console.log('Disable Tilt')}
    >
      <span className="tilt-control-icon-wrapper">
        <TiltIcon className="tilt-control-icon" />
      </span>
    </AngleButton>
  )
}
