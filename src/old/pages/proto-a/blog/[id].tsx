import { BlogPost, getAllPosts, getPost } from '@/lib/blogPosts'
import { NextPageExtended } from '@/old/pages/_app'
import type { InferGetStaticPropsType } from 'next'
import { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'

type BlogPostPageProps = {
  data: {
    blogPost: BlogPost
  }
}

// const StyledDiv = styled.div({
//   maxWidth: 700,
//   marginInline: 'auto',
// })

// const MarkdownImage = styled.img({
//   width: '100%',
// })

export const getStaticProps: GetStaticProps<BlogPostPageProps> = async ({
  params,
}) => {
  const slug = params?.slug as string

  const blogPostData = await getPost(slug)

  return {
    props: {
      data: {
        blogPost: blogPostData,
      },
    },
  }
}

export const getStaticPaths: GetStaticPaths = async () => {
  const allBlogPostsData = await getAllPosts()

  const paths = allBlogPostsData.map(blog => ({
    params: {
      slug: blog.slug,
      id: blog.slug,
    },
  }))

  return {
    paths,
    fallback: false,
  }
}

// const StyledBackButton = styled.a({
//     display: 'inline-block',
//     margin: 0,
//     padding: '0px 6px',
//     border: `${theme.color.purple} 0.2rem solid`,
//     borderRadius: 10,
//     cursor: 'pointer',
//     transition: 'ease-in-out 0.2s',
//     textDecoration: 'none',

//     ':hover': {
//       backgroundColor: '#b438d8',
//       color: theme.color.white,
//     },
//     ':focus': {
//       backgroundColor: '#b438d8',
//       color: theme.color.white,
//     },
//   })

const Post: NextPageExtended<
  InferGetStaticPropsType<typeof getStaticProps>
> = ({ data }) => {
  //   const theme = useTheme()

  const { blogPost } = data

  return (
    <div>
      <Head>
        <title>{blogPost?.title}</title>
      </Head>

      <Link href="/blog">⬅ Back</Link>
      <br />

      <small>
        <time dateTime={blogPost?.date}>{blogPost?.date}</time>
      </small>

      <h1>{blogPost?.title}</h1>

      <h2>{blogPost?.teaser}</h2>

      <article>
        {blogPost.content && (
          <ReactMarkdown
            components={{
              img(props: any) {
                return (
                  <>
                    {/* Because the Next Image requires a width and height, we will instead use a vanilla img tag */}
                    {/* Alt-text will be automatically inherited from the ...props spread */}
                    {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text*/}
                    <img {...props} />
                  </>
                )
              },
            }}
          >
            {blogPost.content}
          </ReactMarkdown>
        )}
      </article>
    </div>
  )
}

Post.backButtonLink = '/blog'

export default Post
