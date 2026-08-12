import clsx from 'clsx'
import { JSX } from 'react'

export const Paragraph = (props: JSX.IntrinsicElements['p']) => {
  return <p {...props} className={clsx('paragraph', props.className)} />
}

export const Heading1 = (props: JSX.IntrinsicElements['h1']) => {
  return (
    <h1 {...props} className={clsx('heading', 'heading-1', props.className)} />
  )
}

export const Heading2 = (props: JSX.IntrinsicElements['h2']) => {
  return (
    <h2 {...props} className={clsx('heading', 'heading-2', props.className)} />
  )
}

export const Heading3 = (props: JSX.IntrinsicElements['h3']) => {
  return (
    <h3 {...props} className={clsx('heading', 'heading-3', props.className)} />
  )
}

export const Heading4 = (props: JSX.IntrinsicElements['h4']) => {
  return (
    <h4 {...props} className={clsx('heading', 'heading-4', props.className)} />
  )
}

export const Heading5 = (props: JSX.IntrinsicElements['h5']) => {
  return (
    <h5 {...props} className={clsx('heading', 'heading-5', props.className)} />
  )
}

export const Heading6 = (props: JSX.IntrinsicElements['h6']) => {
  return (
    <h6 {...props} className={clsx('heading', 'heading-6', props.className)} />
  )
}

export const Ul = (props: JSX.IntrinsicElements['ul']) => {
  return (
    <ul
      {...props}
      className={clsx('paragraph list unordered-list', props.className)}
    />
  )
}

export const Ol = (props: JSX.IntrinsicElements['ol']) => {
  return (
    <ol
      {...props}
      className={clsx('paragraph list ordered-list', props.className)}
    />
  )
}

export const Li = (props: JSX.IntrinsicElements['li']) => {
  return <li {...props} className={clsx('list-item', props.className)} />
}

export const Em = (props: JSX.IntrinsicElements['em']) => {
  return <em {...props} className={clsx('emphasis', props.className)} />
}

export const Strong = (props: JSX.IntrinsicElements['strong']) => {
  return <strong {...props} className={clsx('strong', props.className)} />
}

export const Strikethrough = (props: JSX.IntrinsicElements['del']) => {
  return <del {...props} className={clsx('strikethrough', props.className)} />
}

export const CodeSnippet = (props: JSX.IntrinsicElements['code']) => {
  return (
    <code
      {...props}
      className={clsx('code-format code-snippet', props.className)}
    />
  )
}

export const Pre = (props: JSX.IntrinsicElements['pre']) => {
  return (
    <pre
      {...props}
      className={clsx('code-format code-block', props.className)}
    />
  )
}

export const BlockQuote = (props: JSX.IntrinsicElements['blockquote']) => {
  return (
    <blockquote {...props} className={clsx('blockquote', props.className)} />
  )
}
