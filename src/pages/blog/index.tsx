import { StyledSection } from '@/components/Layout'
import type { BlogPost } from '@/lib/blogPosts'
import { getAllPostsData } from '@/lib/blogPosts'
import { NextPageExtended } from '@/pages/_app'
import type { InferGetStaticPropsType } from 'next'
import { GetStaticProps } from 'next'
import Head from 'next/head'
import Image from 'next/legacy/image'
import Link from 'next/link'

type BlogPageProps = {
  data: {
    blogPosts: BlogPost[]
  }
}

// const StyledArticle = styled.article({ display: 'flex', marginBlock: 40 })

// const StyledImageLink = styled.a({ marginRight: '20px' })

export const getStaticProps: GetStaticProps<BlogPageProps> = async context => {
  const allBlogPostsData: BlogPost[] = await getAllPostsData()

  return {
    props: {
      data: {
        blogPosts: allBlogPostsData,
      },
    },
  }
}

const Blog: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  const { blogPosts } = data

  return (
    <StyledSection>
      <Head>
        <title>Riley Abrahamson&apos;s Blog</title>
      </Head>

      {blogPosts.map((blog: BlogPost) => (
        <article key={blog.id}>
          <Link href={`/blog/${blog.id}`}>
            <Image
              src={blog.thumbnail.url}
              alt={blog.title}
              width={300}
              height={225}
            />
          </Link>
          <div>
            <small>
              <time dateTime={blog.date}>{blog.date}</time>
            </small>

            <br />

            <Link href={`/blog/${blog.id}`}>
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}

              <h2>{blog.title}</h2>
            </Link>

            <h3>{blog.teaser}</h3>
          </div>
        </article>
      ))}
    </StyledSection>
  )
}

Blog.backButtonLink = '/'

export default Blog
