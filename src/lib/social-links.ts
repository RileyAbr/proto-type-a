import { BlueskyIcon } from '@/components/icons/BlueskyIcon'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import { JSX } from 'react/jsx-runtime'

export type SocialLink = {
  name: string
  href: string
  icon: ({ className }: { className: string }) => JSX.Element
  className: string
  color?: string
}

export const sharedSocialLinks: SocialLink[] = [
  {
    name: 'Bluesky',
    href: 'https://bsky.app/profile/rileyabrahamson.com',
    icon: BlueskyIcon,
    className: 'home-social-link-bluesky',
    color: '#1185FE',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/RileyAbr',
    icon: GitHubIcon,
    className: 'home-social-link-github',
    color: '#101411',
  },
] as const
