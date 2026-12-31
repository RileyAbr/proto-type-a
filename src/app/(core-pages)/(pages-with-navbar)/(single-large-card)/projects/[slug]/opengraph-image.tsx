import { ogSize } from '@/components/og/BaseOGImage'
import { SidebarOGImage } from '@/components/og/SidebarOGImage'
import { getProject } from '@/lib/portfolioProjects'

export const alt = 'Project - Riley Abrahamson'

export const size = ogSize

export const contentType = 'image/png'

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const slug = (await params).slug
  const project = await getProject(slug)

  return await SidebarOGImage({
    title: project.title,
    subtitle: project.description,
  })
}
