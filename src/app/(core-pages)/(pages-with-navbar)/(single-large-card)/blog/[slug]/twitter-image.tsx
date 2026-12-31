import { ogSize } from '@/components/og/BaseOGImage'
import { SidebarOGImage } from '@/components/og/SidebarOGImage'
import { getPost } from '@/lib/blogPosts'

export const alt = 'Blog'

export const size = ogSize

export const contentType = 'image/png'

export async function generateImageMetadata({
  params,
}: {
  params: { slug: string }
}) {
  const slug = (await params).slug
  const post = await getPost(slug)

  return [
    {
      id: slug,
      alt: `${post.title} - Riley Abrahamson`,
      contentType: 'image/png',
    },
  ]
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const slug = (await params).slug
  const post = await getPost(slug)

  return await SidebarOGImage({
    title: post.title,
    subtitle: post.abstract,
  })
}
