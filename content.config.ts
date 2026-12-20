import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { defineOgImageSchema, defineRobotsSchema, defineSchemaOrgSchema, defineSitemapSchema } from '@nuxtjs/seo/content'
import { LOCALES } from './types/locale'

const localized = z.object({
  en: z.string(),
  es: z.string(),
  pt: z.string(),
})
const localizedOrPlain = z.union([
  z.string(),
  localized,
])

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/**/*.md',
      schema: z.object({
        slug: z.string(),
        locale: z.enum(LOCALES),
        title: z.string(),
        description: z.string(),
        publishedAt: z.string(),
        readingTime: z.number().optional(),
        tags: z.array(z.string()),
        cover: z.string().optional(),
        favorite: z.boolean().optional(),
        robots: defineRobotsSchema(),
        sitemap: defineSitemapSchema(),
        ogImage: defineOgImageSchema(),
        schemaOrg: defineSchemaOrgSchema(),
      }),
    }),
    writings: defineCollection({
      type: 'page',
      source: 'writings/**/*.md',
      schema: z.object({
        slug: z.string(),
        locale: z.enum(LOCALES),
        title: z.string(),
        description: z.string(),
        publishedAt: z.string(),
        readingTime: z.number(),
        cover: z.string().optional(),
        tags: z.array(z.string()),
        robots: defineRobotsSchema(),
        sitemap: defineSitemapSchema(),
        ogImage: defineOgImageSchema(),
        schemaOrg: defineSchemaOrgSchema(),
      }),
    }),
    skills: defineCollection({
      type: 'data',
      source: 'skills.json',
      schema: z.object({
        body: z.array(z.object({
          id: z.string(),
          name: localized,
          items: z.array(z.object({
            name: z.union([
              z.string(),
              localized,
            ]),
            icon: z.string().optional(),
          })),
        })),
      }),
    }),
    experiences: defineCollection({
      type: 'data',
      source: 'experiences/*.json',
      schema: z.object({
        title: localized,
        company: localizedOrPlain,
        companyUrl: z.string().url().optional(),
        startDate: z.string(),
        endDate: z.string().optional(),
        location: localizedOrPlain,
        highlights: z.array(localized),
        tags: z.array(z.string()).optional(),
      }),
    }),
    education: defineCollection({
      type: 'data',
      source: 'education/*.json',
      schema: z.object({
        kind: z.enum(['degree', 'certification', 'course']),
        title: localized,
        institution: z.string().optional(),
        institutionUrl: z.string().url().optional(),
        location: localizedOrPlain.optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        credentialUrl: z.string().url().optional(),
        description: localized.optional(),
        tags: z.array(z.string()).optional(),
      }),
    }),
  },
})
