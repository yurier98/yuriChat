import process from 'node:process'
import { definePerson } from 'nuxt-schema-org/schema'

// Real production domain (Vercel). Was previously defaulting to
// yurier98.github.io, which serves a stale copy of this portfolio — pointing the
// canonical there told Google the real page lived on that old build.
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://yurierherrera.vercel.app'
const nitroPreset = process.env.NITRO_PRESET || 'vercel'

export default defineNuxtConfig({
  compatibilityDate: '2026-02-05',

  // Nuxt App
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      templateParams: {
        separator: '•',
      },
    },
    rootAttrs: {
      class: 'bg-[var(--ui-bg)]',
    },
  },

  css: ['~/assets/css/main.css'],

  // Nuxt Modules
  modules: [
    '@nuxt/ui',
    '@nuxtjs/seo',
    '@nuxt/content',
    'nuxt-studio',
    '@vueuse/nuxt',
    '@nuxt/image',
    '@vueuse/motion/nuxt',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
  ],

  icon: {
    serverBundle: 'local',
    clientBundle: {
      scan: true,
      sizeLimitKb: 512,
    },
  },

  // Dynamic OG image generation is OFF on purpose. It was tried and reverted:
  // the generated images were correct when fetched directly, but the share
  // preview never rendered them, so the site goes back to the single static
  // image at public/og.png, which does preview correctly.
  ogImage: {
    enabled: false,
  },
  linkChecker: {
    enabled: false,
  },

  site: {
    url: siteUrl,
    name: 'Yurier Herrera',
    description: 'Digital product architect building AI-powered products with judgment: software architecture, project management and leadership.',
  },

  schemaOrg: {
    // The JSON-LD graph is ~2KB unminified, which makes unhead warn about the
    // inline script and ships dead bytes on every page. Google requires
    // structured data to be INLINE (an external .jsonld file is not supported),
    // so minifying is the only lever available.
    minify: true,
    identity: definePerson({
      // Basic Information, if applicable
      name: 'Yurier Herrera',
      givenName: 'Yurier',
      familyName: 'Herrera',

      // Profile Information, if applicable
      image: '/profile.webp',
      description: 'Digital product architect who designs and builds AI-powered products: software architecture, project management, leadership and teaching.',
      jobTitle: 'Digital Product Architect',
      knowsAbout: [
        'Artificial intelligence',
        'Software architecture',
        'Project management',
        'Computer vision',
        'Augmented reality',
        'Product design',
      ],
      knowsLanguage: ['es', 'en', 'pt-BR'],
      url: siteUrl,
      sameAs: [
        'https://github.com/yurier98',
        'https://t.me/yurierherrera',
      ],
    }),
  },

  // Nuxt Content
  content: {
    build: {
      markdown: {
        highlight: {
          langs: [
            'json',
            'js',
            'ts',
            'html',
            'css',
            'vue',
            'shell',
            'mdc',
            'md',
            'yaml',
            'python',
            'ts',
            'javascript',
            'r',
          ],
          theme: 'github-dark',
        },
        remarkPlugins: {
          'remark-math': {},
        },
        rehypePlugins: {
          'rehype-katex': {
            output: 'mathml',
          },
        },
      },
    },
  },

  vite: {
    build: {
      sourcemap: false,
    },
  },

  // Nuxt SEO
  seo: {
    automaticTwitterTags: false,
  },

  // Nuxt Color Mode
  colorMode: {
    preference: 'system',
    fallback: 'light',
  },

  // Nuxt Devtools
  devtools: {
    enabled: true,
    timeline: { enabled: true },
  },

  // Nuxt I18N
  i18n: {
    strategy: 'prefix_except_default',
    baseUrl: siteUrl,
    locales: [
      {
        code: 'en',
        language: 'en-US',
        name: 'English',
        icon: 'i-twemoji-flag-united-states',
        file: 'en.json',
      },
      {
        code: 'es',
        language: 'es-ES',
        name: 'Español',
        icon: 'i-twemoji-flag-spain',
        file: 'es.json',
      },
      {
        code: 'pt',
        language: 'pt-BR',
        name: 'Português (Brasil)',
        icon: 'i-twemoji-flag-brazil',
        file: 'pt.json',
      },
    ],
    defaultLocale: 'en',
    langDir: 'locales',
    restructureDir: '',
  },

  // Nuxt Fonts (bundled with @nuxt/ui)
  fonts: {
    families: [
      {
        name: 'DM Sans',
        weights: [400, 500, 600, 700, 800, 900],
        global: true,
      },
    ],
  },

  // Nitro
  nitro: {
    experimental: {
      openAPI: true,
    },
    preset: nitroPreset,
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
    prerender: {
      routes: ['/', '/es', '/pt'],
      crawlLinks: true,
    },
  },

  studio: {
    // repository auto-detected from VERCEL_GIT_* env vars when deployed via Git
    repository: {
      provider: 'github',
      owner: 'yurier98',
      repo: 'yuriChat',
      branch: 'main',
    },
  },

  // Nuxt Env
  runtimeConfig: {
    discord: {
      userId: '',
      id: '',
      token: '',
    },
    public: {
      i18n: {
        baseUrl: siteUrl,
      },
    },
  },
})
