import { BlueskyIcon } from '@/components/icons/BlueskyIcon'
import { DiscordIcon } from '@/components/icons/DiscordIcon'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import { LinkedInIcon } from '@/components/icons/LinkedInIcon'
import { JSX } from 'react/jsx-runtime'

export type SocialLink = {
  name: string
  username?: string
  href: string
  icon: ({ className }: { className: string }) => JSX.Element
  color?: string
}

const socialLinks = {
  bluesky: {
    name: 'Bluesky',
    username: '@rileyabrahamson.com',
    href: 'https://bsky.app/profile/rileyabrahamson.com',
    icon: BlueskyIcon,
    color: '#1185FE',
  },
  github: {
    name: 'GitHub',
    username: 'RileyAbr',
    href: 'https://github.com/RileyAbr',
    icon: GitHubIcon,
    color: '#101411',
  },
  discord: {
    name: 'Discord',
    username: 'd.boy9',
    href: 'https://discord.gg/XUNbETHs',
    icon: DiscordIcon,
    color: '#5865F2',
  },
  linkedIn: {
    name: 'LinkedIn',
    username: 'Riley Abrahamson',
    href: 'https://www.linkedin.com/in/rileyabr',
    icon: LinkedInIcon,
    color: '#0077B5',
  },
} as const

export const homeSocialLinks: SocialLink[] = [
  socialLinks['bluesky'],
  socialLinks['github'],
] as const

export const contactSocialLinks: SocialLink[] = [
  socialLinks['bluesky'],
  socialLinks['discord'],
  socialLinks['github'],
  socialLinks['linkedIn'],
] as const
