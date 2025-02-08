import { cosmic } from './cosmic-js/cosmic-client'

type BaseCosmicBlogPostType = {
  slug: string
  title: string
  content: string
  metadata: {
    teaser: string
    date: string
    abstract: string
    content: string
    thumbnail: {
      url: string
      imgix_url: string
    }
  }
}

export type CosmicBlogPost = {
  object: BaseCosmicBlogPostType
}

export type CosmicBlogPostList = {
  objects: BaseCosmicBlogPostType[]
  total: number
}

export type BlogPost = {
  id: string
  title: string
  teaser?: string
  date: string
  abstract?: string
  content?: string
  thumbnail: {
    url: string
    imgix_url: string
  }
}

export async function getAllPostsData(): Promise<BlogPost[]> {
  const blogs: CosmicBlogPostList = await cosmic.objects
    .find({ type: 'blogs' })
    .props('slug,title,metadata')
    .depth(1)
    .sort('-metadata.date')

  return blogs.objects.map(blog => ({
    id: blog.slug,
    title: blog.title,
    teaser: blog.metadata.teaser,
    date: blog.metadata.date,
    abstract: blog.metadata.abstract,
    content: blog.metadata.content,
    thumbnail: blog.metadata.thumbnail,
  }))
}

export async function getPostData(id: string): Promise<BlogPost> {
  const blog: CosmicBlogPost = await cosmic.objects
    .findOne({
      type: 'blogs',
      slug: id,
    })
    .props('slug,title,metadata')
    .depth(1)

  return {
    id: blog.object.slug,
    title: blog.object.title,
    teaser: blog.object.metadata.teaser,
    date: blog.object.metadata.date,
    abstract: blog.object.metadata.abstract,
    content: blog.object.metadata.content,
    thumbnail: blog.object.metadata.thumbnail,
  } as BlogPost
}
