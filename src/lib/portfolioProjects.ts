import { cosmic } from './cosmic-js/cosmic-client'

type ModalMediaType = {
  slug: 'image' | 'video'
  title: 'Image' | 'Video'
  type: 'media-types'
}

type ModalMedia = {
  url: string
  imgix_url: string
}

type TechUsed = {
  slug: string
  title: string
  type: 'tech-skills'
}

export type CosmicProject = {
  slug: string
  title: string
  metadata: {
    description: string
    date: string
    thumbnail: {
      url: string
      imgix_url: string
    }
    teaser: string
    modal_media_type: ModalMediaType[]
    modal_media: ModalMedia
    tech_used: TechUsed[]
    external_link: string | null
    source_link: string | null
    visibility: 'visible' | 'hidden'
  }
}

export type CosmicProjectList = {
  objects: CosmicProject[]
  total: number
}

export type Project = {
  id: string
  title: string
  teaser: string
  date: string
  thumbnail: {
    url: string
    imgix_url: string
  }
  description: string
  modal_media_type: ModalMediaType[]
  modal_media: ModalMedia
  tech_used: TechUsed[]
  external_link: string | null
  source_link: string | null
  visibility: 'visible' | 'hidden'
}

export async function getAllProjectsData(): Promise<Project[]> {
  const projects: CosmicProjectList = await cosmic.objects
    .find({
      type: 'projects',
      'metadata.visibility': {
        $eq: 'visible',
      },
    })
    .props('slug,title,metadata')
    .sort('-metadata.date')
    .depth(1)

  return projects.objects.map(project => ({
    id: project.slug,
    title: project.title,
    teaser: project.metadata.teaser,
    date: project.metadata.date,
    thumbnail: project.metadata.thumbnail,
    description: project.metadata.description,
    modal_media_type: project.metadata.modal_media_type,
    modal_media: project.metadata.modal_media,
    tech_used: project.metadata.tech_used,
    external_link: project.metadata.external_link,
    source_link: project.metadata.source_link,
    visibility: project.metadata.visibility,
  }))
}

export async function getProjectData(id: string): Promise<Project> {
  const project: CosmicProject = await cosmic.objects
    .findOne({
      type: 'projects',
      slug: id,
    })
    .props('slug,title,metadata')
    .depth(1)

  return {
    id: project.slug,
    title: project.title,
    teaser: project.metadata.teaser,
    date: project.metadata.date,
    thumbnail: project.metadata.thumbnail,
    description: project.metadata.description,
    modal_media_type: project.metadata.modal_media_type,
    modal_media: project.metadata.modal_media,
    tech_used: project.metadata.tech_used,
    external_link: project.metadata.external_link,
    source_link: project.metadata.source_link,
    visibility: project.metadata.visibility,
  }
}
