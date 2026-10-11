import { DateComponent } from '@/components/Date/Date'
import { MarkdownComponentLibrary } from '@/components/markdown-components/MarkdownComponentLibrary'
import { Heading1 } from '@/components/Typography/Typography'
import { getAllPostsSlugs, getPost } from '@/lib/blogPosts'
import { MDXRemote } from 'next-mdx-remote-client/rsc'
import Image from 'next/image'

export async function generateStaticParams() {
  const allPostsSlugs = await getAllPostsSlugs()

  return allPostsSlugs
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const post = await getPost(slug)

  return (
    <div>
      <header className="blog-post-header">
        {post.thumbnail ? (
          <figure className="blog-post-thumbnail-figure">
            <Image
              src={post.thumbnail.url}
              alt={post.teaser || ''}
              width={1280}
              height={720}
              loading="eager"
              className="blog-post-thumbnail"
            />
          </figure>
        ) : (
          <div
            role="presentation"
            className="blog-thumbnail-placeholder blog-post-thumbnail-placeholder"
          />
        )}

        <Heading1 className="blog-post-title">{post.title}</Heading1>

        <hr className="blog-post-header-divider" />

        <div>
          <DateComponent datetime={post.date} />
        </div>
      </header>

      {post.content && (
        <MDXRemote
          source={post.content}
          components={MarkdownComponentLibrary}
        />
      )}
    </div>
  )
}
