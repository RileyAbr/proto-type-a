import { DateComponent } from '@/components/Date'
import { Link } from '@/components/Link'
import { Heading2, Paragraph } from '@/components/Typography'
import { getAllPostsListItems } from '@/lib/blogPosts'
import Image from 'next/image'

export default async function Blog() {
  const allBlogPostsData = await getAllPostsListItems()

  return (
    <>
      <h1 id="blog-heading" className="visually-hidden-accessible">
        Blog
      </h1>

      <section
        aria-labelledby="blog-heading"
        style={{
          display: 'flex',
          height: '100%',
          flexDirection: 'column',
          gap: '2rem',
          paddingTop: '0.75rem',
          paddingBlock: '1.5rem',
          paddingInline: '1rem',
          overflowY: 'auto',
          scrollbarWidth: 'thin',
          scrollbarGutter: 'stable',
          scrollbarColor: 'var(--color-white) transparent',
        }}
      >
        {allBlogPostsData.map(blog => (
          <Link
            href={`blog/${blog.slug}`}
            key={blog.slug}
            className="card-transparent-border"
            style={{ textDecoration: 'none' }}
          >
            <article
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: '0.75rem',
                padding: '0.75rem',
              }}
            >
              <div>
                {blog.thumbnail ? (
                  <Image
                    src={blog.thumbnail.url}
                    alt={blog.title}
                    width={400}
                    height={225}
                    style={{ flex: 1, objectFit: 'cover', borderRadius: 16 }}
                  />
                ) : (
                  <div
                    role="presentation"
                    className="blog-thumbnail-placeholder blog-item-thumbnail-placeholder"
                  />
                )}
              </div>

              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <Heading2 className="blog-item-title">{blog.title}</Heading2>
                  <DateComponent datetime={blog.date} />
                </div>
                <Paragraph className="blog-item-teaser">
                  {blog.teaser ? blog.teaser : ''}
                </Paragraph>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </>
  )
}
