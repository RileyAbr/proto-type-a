import { cosmic } from './cosmic-js/cosmic-client'

type BaseCosmicBlogPost = {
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
  object: BaseCosmicBlogPost
}

export type CosmicBlogPostList = {
  objects: BaseCosmicBlogPost[]
  total: number
}

export type BlogPostListItem = {
  slug: string
  title: string
  date: string
  teaser: string
  thumbnail: {
    url: string
    imgix_url: string
  }
}

export type BlogPost = {
  slug: string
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

export async function getAllPostsListItems(): Promise<BlogPostListItem[]> {
  'use cache'

  const blogs: CosmicBlogPostList = await cosmic.objects
    .find({
      type: 'blogs',
      'metadata.visibility': {
        $eq: 'visible',
      },
    })
    .props('slug,title,metadata')
    .depth(1)
    .sort('-metadata.date')

  return blogs.objects.map(blog => ({
    slug: blog.slug,
    title: blog.title,
    date: blog.metadata.date,
    teaser: blog.metadata.teaser,
    thumbnail: blog.metadata.thumbnail,
  }))
}

export async function getAllPostsSlugs(): Promise<{ slug: string }[]> {
  const blogs: CosmicBlogPostList = await cosmic.objects
    .find({
      type: 'blogs',
      'metadata.visibility': {
        $eq: 'visible',
      },
    })
    .props('slug,title,metadata')
    .depth(1)
    .sort('-metadata.date')

  return blogs.objects.map(blog => ({
    slug: blog.slug,
  }))
}

export async function getAllPosts(): Promise<BlogPost[]> {
  'use cache'

  const blogs: CosmicBlogPostList = await cosmic.objects
    .find({
      type: 'blogs',
      'metadata.visibility': {
        $eq: 'visible',
      },
    })
    .props('slug,title,metadata')
    .depth(1)
    .sort('-metadata.date')

  return blogs.objects.map(blog => ({
    slug: blog.slug,
    title: blog.title,
    teaser: blog.metadata.teaser,
    date: blog.metadata.date,
    abstract: blog.metadata.abstract,
    content: blog.metadata.content,
    thumbnail: blog.metadata.thumbnail,
  }))
}

export async function getPost(slug: string): Promise<BlogPost> {
  'use cache'

  const blog: CosmicBlogPost = await cosmic.objects
    .findOne({
      type: 'blogs',
      slug: slug,
    })
    .props('slug,title,metadata')
    .depth(1)

  return {
    slug: blog.object.slug,
    title: blog.object.title,
    teaser: blog.object.metadata.teaser,
    date: blog.object.metadata.date,
    abstract: blog.object.metadata.abstract,
    content: blog.object.metadata.content,
    thumbnail: blog.object.metadata.thumbnail,
  }
}
