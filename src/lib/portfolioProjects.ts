import { cosmic } from './cosmic-js/cosmic-client'

type ModalMediaType = {
  slug: 'image' | 'video'
  title: 'Image' | 'Video'
  type: 'media-types'
}

type ModalMedia = {
  url: string
  imgix_url: string
  alt?: string
}

type TechUsed = {
  slug: string
  title: string
  type: 'tech-skills'
}

type BaseCosmicProject = {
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
    modal_media_type?: ModalMediaType[]
    modal_media?: ModalMedia
    tech_used: TechUsed[]
    external_link: string | null
    source_link: string | null
    visibility: 'visible' | 'hidden'
  }
}

export type CosmicProject = {
  object: BaseCosmicProject
}

export type CosmicProjectList = {
  objects: BaseCosmicProject[]
  total: number
}

export type ProjectListItem = {
  slug: string
  title: string
  date: string
  teaser: string
  thumbnail: {
    url: string
    imgix_url: string
  }
  tech_used: TechUsed[]
}

export type Project = {
  slug: string
  title: string
  teaser: string
  date: string
  thumbnail: {
    url: string
    imgix_url: string
    alt?: string
  }
  description: string
  modal_media_type?: ModalMediaType[]
  modal_media?: ModalMedia
  tech_used: TechUsed[]
  external_link: string | null
  source_link: string | null
  visibility: 'visible' | 'hidden'
}

export async function getAllProjectListItems(): Promise<ProjectListItem[]> {
  'use cache'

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
    slug: project.slug,
    title: project.title,
    date: project.metadata.date,
    teaser: project.metadata.teaser,
    thumbnail: project.metadata.thumbnail,
    tech_used: project.metadata.tech_used,
  }))
}

export async function getAllProjectsSlugs(): Promise<{ slug: string }[]> {
  const projects: CosmicProjectList = await cosmic.objects
    .find({
      type: 'projects',
      'metadata.visibility': {
        $eq: 'visible',
      },
    })
    .props('slug,title,metadata')
    .depth(1)
    .sort('-metadata.date')

  return projects.objects.map(project => ({
    slug: project.slug,
  }))
}

export async function getAllProjects(): Promise<Project[]> {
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
    slug: project.slug,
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

export async function getProject(id: string): Promise<Project> {
  'use cache'

  const project: CosmicProject = await cosmic.objects
    .findOne({
      type: 'projects',
      slug: id,
    })
    .props('slug,title,metadata')
    .depth(1)

  return {
    slug: project.object.slug,
    title: project.object.title,
    teaser: project.object.metadata.teaser,
    date: project.object.metadata.date,
    thumbnail: project.object.metadata.thumbnail,
    description: project.object.metadata.description,
    modal_media_type: project.object.metadata.modal_media_type,
    modal_media: project.object.metadata.modal_media,
    tech_used: project.object.metadata.tech_used,
    external_link: project.object.metadata.external_link,
    source_link: project.object.metadata.source_link,
    visibility: project.object.metadata.visibility,
  }
}
