import Image from 'next/legacy/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React from 'react'
import { UrlObject } from 'url'

type NavLinkTypes = {
  href: string | UrlObject
  children: React.ReactNode
}

// const StyledLink = styled.a({
//     color: active ? '#b438d8' : 'inherit', // Check whether we are on the same page as the link, if so color it the theme color
//     fontFamily: theme.font.header,
//     fontSize: '1.5rem',
//     marginInline: '10px',
//     paddingBottom: active ? '0.3rem' : '0',
//     borderBottom: active ? `${theme.color.purple} 0.2rem solid` : 'none',
//     textDecoration: 'none',
//     transition: 'ease-in-out 0.2s',
//     ':hover': {
//       color: '#b438d8',
//       paddingBottom: '0.3rem',
//       borderBottom: `${theme.color.purple} 0.2rem solid`,
//     },
//     ':focus': {
//       color: '#b438d8',
//       paddingBottom: '0.3rem',
//       borderBottom: `${theme.color.purple} 0.2rem solid`,
//     },
//   })

const NavLink = ({ href, children }: NavLinkTypes) => {
  const router = useRouter()
  //   const theme = useTheme()

  //   const active = '/' + router.pathname.replace(/^\/([^\/]*).*$/, '$1') === href // The Regex string extracts just the first page in the url. This allows us to check if we are on "Blog" when the router is pointing to "/blog/[id]"

  return (
    <Link href={href} passHref>
      {children}
    </Link>
  )
}

// const LogoLink = styled.a({
//   width: logoWidth,
//   margin: '0 auto',
// })

// const LogoImage = styled(Image)({
//   cursor: 'pointer',
//   transition: 'ease-in-out 0.2s',
//   ':hover': {
//     opacity: 0.8,
//   },
//   ':focus': {
//     opacity: 0.8,
//   },
// })

const LogoLink = () => {
  const logoWidth = 300
  const logoHeight = logoWidth / 2

  return (
    <Link href="/" passHref>
      <Image
        priority
        src="/images/Riley-Logo.webp"
        width={logoWidth}
        height={logoHeight}
        alt={"Riley Abrahamson's logo"} // Alt text for a logo should contain the name of the company and the word "logo"
      />
    </Link>
  )
}

// const NavLinkContainer = styled.div({
//     marginTop: '1rem',
//     display: 'flex',
//     flexFlow: 'row nowrap',
//     justifyContent: 'center',

//     // Temporary fix for small screens until a hamburger menu is implemented
//     [mq.base('450px')]: {
//       flexWrap: 'wrap',
//     },
//   })

const NavLinks = ({
  children,
}: {
  children?: React.ReactNode | React.ReactNode[]
}) => {
  return <div>{children}</div>
}

// The decision was made to use a "listless" navigation off this article from CSS-Tricks:
// https://css-tricks.com/navigation-in-lists-to-be-or-not-to-be/

// const Nav = styled.nav({
//   display: 'flex',
//   flexFlow: 'column wrap',
//   width: 'min-content',
//   margin: '0 auto',
//   paddingTop: '2.5rem',
// })

const Nav = ({
  children,
}: {
  children?: React.ReactNode | React.ReactNode[]
}) => {
  return (
    <nav role="navigation">
      <LogoLink />
      <NavLinks>{children}</NavLinks>
    </nav>
  )
}

export { Nav, NavLink }
