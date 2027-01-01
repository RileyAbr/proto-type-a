import { ArticleList } from '@/components/ArticleList/ArticleList'
import { ArticleListCard } from '@/components/ArticleListCard/ArticleListCard'
import { getAllPostsListItems } from '@/lib/blogPosts'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
}

export default async function Blog() {
  const allBlogPostsData = await getAllPostsListItems()

  return (
    <>
      <h1 id="blog-heading" className="visually-hidden-accessible">
        Blog
      </h1>

      <ArticleList aria-labelledby="blog-heading">
        {allBlogPostsData.map((blog, i) => (
          <ArticleListCard
            key={blog.slug}
            href={`blog/${blog.slug}`}
            title={blog.title}
            teaser={blog.teaser}
            date={blog.date}
            thumbnail={
              blog.thumbnail
                ? {
                    src: blog.thumbnail.url,
                    alt: blog.title,
                    loading: i <= 4 ? 'eager' : 'lazy',
                  }
                : undefined
            }
          ></ArticleListCard>
        ))}
      </ArticleList>
    </>
  )
}
