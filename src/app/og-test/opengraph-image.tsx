import { ogSize } from '@/components/og/BaseOGImage'
import { SidebarOGImage } from '@/components/og/SidebarOGImage'

export const alt = 'OG Test - Riley Abrahamson'

export const size = ogSize

export const contentType = 'image/png'

export default async function Image() {
  return await SidebarOGImage({
    title: 'OG Test',
  })
}
