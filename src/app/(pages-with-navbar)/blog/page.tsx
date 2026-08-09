import { Link } from '@/components/Link'
import { getAllPostsListItems } from '@/lib/blogPosts'
import Image from 'next/image'

export default async function Home() {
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
            href={`blog/${blog.id}`}
            key={blog.id}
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
                    style={{ width: 400, height: 225 }}
                  ></div>
                )}
              </div>

              <div>
                <h2>{blog.title}</h2>
                <time
                  dateTime={new Date(blog.date).toISOString().split('T')[0]}
                >
                  {new Date(blog.date).toISOString().split('T')[0]}
                </time>
                <p>{blog.teaser ? blog.teaser : ''}</p>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </>
  )
}
