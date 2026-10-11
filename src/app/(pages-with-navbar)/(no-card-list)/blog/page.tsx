import { DateComponent } from '@/components/Date/Date'
import { Link } from '@/components/Link'
import { Heading2, Paragraph } from '@/components/Typography/Typography'
import { getAllPostsListItems } from '@/lib/blogPosts'
import Image from 'next/image'

export default async function Blog() {
  const allBlogPostsData = await getAllPostsListItems()

  return (
    <>
      <h1 id="blog-heading" className="visually-hidden-accessible">
        Blog
      </h1>

      <section aria-labelledby="blog-heading" className="card-list">
        <div style={{ maxWidth: 1000, marginInline: 'auto' }}>
          {allBlogPostsData.map((blog, i) => (
            <Link
              href={`blog/${blog.slug}`}
              key={blog.slug}
              className="card-double-border card-list-item-link active-click-shake focus-visible-outline"
            >
              <article className="card-double-border-content card-list-item">
                <figure className="card-list-item-figure">
                  {blog.thumbnail ? (
                    <Image
                      src={blog.thumbnail.url}
                      alt={blog.title}
                      width={400}
                      height={225}
                      className="card-list-thumbnail"
                      loading={i < 4 ? 'eager' : 'lazy'}
                    />
                  ) : (
                    <div
                      role="presentation"
                      className="card-list-item-thumbnail-placeholder"
                    />
                  )}
                </figure>

                <div className="card-list-item-text">
                  <div>
                    <Heading2 className="card-list-item-title">
                      {blog.title}
                    </Heading2>
                    <DateComponent datetime={blog.date} />
                  </div>
                  <Paragraph className="card-list-item-teaser">
                    {blog.teaser ? blog.teaser : ''}
                  </Paragraph>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
