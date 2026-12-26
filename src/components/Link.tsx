import NextLink from 'next/link'

function Link({
  transitionTypes,
  ...props
}: React.ComponentProps<typeof NextLink>) {
  const externalRegEx = /^http/

  if (!externalRegEx.test(props.href.toString())) {
    return <NextLink transitionTypes={transitionTypes} {...props} />
  } else {
    return (
      <a
        {...props}
        target="_blank"
        rel="noopener noreferrer"
        href={props.href.toString()}
      >
        {props.children}
        <span className="visually-hidden-accessible">(Opens in a new tab)</span>
      </a>
    )
  }
}

export { Link }
