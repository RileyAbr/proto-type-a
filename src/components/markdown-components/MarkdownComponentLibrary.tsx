import { Link } from '@/components/Link'
import {
  MarkdownBlockQuote,
  MarkdownCode,
  MarkdownDel,
  MarkdownEm,
  MarkdownH1,
  MarkdownH2,
  MarkdownH3,
  MarkdownH4,
  MarkdownH5,
  MarkdownH6,
  MarkdownLi,
  MarkdownOl,
  MarkdownP,
  MarkdownPre,
  MarkdownStrong,
  MarkdownUl,
} from '@/components/markdown-components/base/MarkdownTypography'
import { stringToSlug } from '@/lib/typography'
import clsx from 'clsx'
import { MDXComponents } from 'next-mdx-remote-client'
import styles from './markdown-components.module.css'

export const MarkdownComponentLibrary: MDXComponents = {
  p(props) {
    return <MarkdownP {...props} />
  },
  a(props) {
    return (
      <Link
        {...props}
        href={props.href}
        className={clsx('text-link focus-visible-outline', props.className)}
      />
    )
  },
  h1(props) {
    return <MarkdownH1 {...props} id={stringToSlug(String(props.children))} />
  },
  h2(props) {
    return <MarkdownH2 {...props} id={stringToSlug(String(props.children))} />
  },
  h3(props) {
    return <MarkdownH3 {...props} id={stringToSlug(String(props.children))} />
  },
  h4(props) {
    return <MarkdownH4 {...props} id={stringToSlug(String(props.children))} />
  },
  h5(props) {
    return <MarkdownH5 {...props} id={stringToSlug(String(props.children))} />
  },
  h6(props) {
    return <MarkdownH6 {...props} id={stringToSlug(String(props.children))} />
  },
  ul(props) {
    return <MarkdownUl {...props} />
  },
  ol(props) {
    return <MarkdownOl {...props} />
  },
  li(props) {
    return <MarkdownLi {...props} />
  },
  blockquote(props) {
    return <MarkdownBlockQuote {...props} />
  },
  pre(props) {
    return <MarkdownPre {...props} />
  },
  em(props) {
    return <MarkdownEm {...props} />
  },
  strong(props) {
    return <MarkdownStrong {...props} />
  },
  del(props) {
    return <MarkdownDel {...props} />
  },
  code(props) {
    return <MarkdownCode {...props} />
  },
  hr(props) {
    return <hr className="horizontal-rule" {...props} />
  },
  img(props) {
    return (
      <img
        {...props}
        className={clsx(styles['markdown-image'], props.className)}
      />
    )
  },
  //   table(props) {
  //     return (
  //       <MarkdownTableWrapper>
  //         <MarkdownBaseTable {...props} />
  //       </MarkdownTableWrapper>
  //     )
  //   },
}
