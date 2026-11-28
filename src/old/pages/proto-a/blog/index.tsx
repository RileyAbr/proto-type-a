import {
  NavPreviewLayout,
  NavPreviewScrollItems,
} from '@/components/old/Layout'
import { NavItem } from '@/components/old/Nav'
import type { BlogPostListItem } from '@/lib/blogPosts'
import { getAllPostsListItems } from '@/lib/blogPosts'
import { NextPageExtended } from '@/old/pages/_app'
import type { InferGetStaticPropsType } from 'next'
import { GetStaticProps } from 'next'
import Head from 'next/head'
import { useState } from 'react'

type BlogPageProps = {
  data: {
    blogPostsList: BlogPostListItem[]
  }
}

// const StyledArticle = styled.article({ display: 'flex', marginBlock: 40 })

// const StyledImageLink = styled.a({ marginRight: '20px' })

export const getStaticProps: GetStaticProps<BlogPageProps> = async context => {
  const allBlogPostsData = await getAllPostsListItems()

  return {
    props: {
      data: {
        blogPostsList: allBlogPostsData,
      },
    },
  }
}

const Blog: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  const { blogPostsList } = data
  const [selectedBlog, setSelectedBlog] = useState<BlogPostListItem>(
    blogPostsList[0],
  )

  return (
    <NavPreviewLayout>
      <Head>
        <title>Riley Abrahamson - Blog</title>
      </Head>

      <h1 className="visually-hidden-accessible">Blogs</h1>

      <NavPreviewScrollItems>
        {blogPostsList.map(blogPost => (
          <NavItem
            key={blogPost.slug}
            text={blogPost.title}
            href={`/blog/${blogPost.slug}`}
            selected={selectedBlog.slug === blogPost.slug}
            onFocusCallback={() => setSelectedBlog(blogPost)}
          />
        ))}
      </NavPreviewScrollItems>

      {/* <NavPreviewMedia
        title={selectedBlog.title}
        cardImage={{
          src: selectedBlog.thumbnail.url,
          alt: selectedBlog.teaser,
        }}
        insetTextComponent={<div>{selectedBlog.date}</div>}
        cardContentComponent={
          <p
            style={{
              display: 'block',
              marginTop: '0.5rem',
              paddingInline: '0.5rem',
              fontSize: '2rem',
              textWrap: 'pretty',
            }}
          >
            {selectedBlog.teaser}
          </p>
        }
      /> */}
    </NavPreviewLayout>
  )
}

Blog.backButtonLink = '/'

export default Blog
