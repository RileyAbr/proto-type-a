import { cosmic } from './cosmic-js/cosmic-client'

export type CosmicPosition = {
  title: string
  slug: string
  metadata: {
    date: string
    thumbnail: {
      url: string
      imgix_url: string
    }
    alt_text: string
    external_link: string
  }
}

export type CosmicPositionList = {
  objects: CosmicPosition[]
  total: number
}

export type Position = {
  title: string
  id: string
  teaser?: string
  date: string
  thumbnail: {
    url: string
    imgix_url: string
  }
  alt_text: string
  external_link: string
}

export async function getAllPositionsData(): Promise<Position[]> {
  const positions: CosmicPositionList = await cosmic.objects
    .find({ type: 'positions' })
    .props('slug,title,metadata')
    .depth(1)
    .sort('-metadata.date')

  return positions.objects.map((position: CosmicPosition) => ({
    id: position.slug,
    title: position.title,
    date: position.metadata.date,
    thumbnail: position.metadata.thumbnail,
    alt_text: position.metadata.alt_text,
    external_link: position.metadata.external_link,
  }))
}

export async function getPositionData(id: string): Promise<Position> {
  const position: CosmicPosition = await cosmic.objects
    .findOne({
      type: 'positions',
      slug: id,
    })
    .props('slug,title,metadata')
    .depth(1)

  return {
    id: position.slug,
    title: position.title,
    date: position.metadata.date,
    thumbnail: position.metadata.thumbnail,
    alt_text: position.metadata.alt_text,
    external_link: position.metadata.external_link,
  } as Position
}
