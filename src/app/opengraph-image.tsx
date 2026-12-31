import { ogSize } from '@/components/og/BaseOGImage'
import { LogoOGImage } from '@/components/og/LogoOGImage'

export const alt = 'Riley Abrahamson'

export const size = ogSize

export const contentType = 'image/png'

export default async function Image() {
  return await LogoOGImage()
}
