import { defineContentConfig, defineCollection } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: 'index.md',
      schema: z.object({
        heading: z.string(),
        image: z.string(),
        roles: z.array(z.string()),
        highlights: z.array(z.string()),
        resumeLink: z.string(),
        resumeLinkText: z.string(),
        focus: z.array(z.object({
          title: z.string(),
          description: z.string(),
        })),
        githubProjects: z.array(z.object({
          name: z.string(),
          language: z.string(),
          description: z.string(),
          link: z.string(),
        })),
        skills: z.array(z.string()),
      })
    }),
    projects: defineCollection({
      type: 'page',
      source: 'projects/**/*.md',
       schema: z.object({
        heading: z.string(),
        description: z.string(),
        tags: z.array(z.string())
       })
    }),
    experience: defineCollection({
      type: 'data',
      source: 'experience/**/*.md',
      schema: z.object({
        title: z.string(),
        company: z.string(),
        period: z.string(),
      })
    }),
  }
})