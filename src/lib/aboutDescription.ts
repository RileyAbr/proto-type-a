import { cosmic } from './cosmic-js/cosmic-client'

export type CosmicAbout = {
  object: {
    title: string
    slug: string
    metadata: {
      description: string
    }
  }
}

export type AboutDescription = {
  description: string
}

export async function getAboutData(): Promise<AboutDescription> {
  'use cache'

  const about: CosmicAbout = await cosmic.objects
    .findOne({
      type: 'about',
      slug: 'about',
    })
    .props('slug,title,metadata')
    .depth(1)

  return {
    description: about.object.metadata.description,
  }
}
