// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  // ── Head Configuration ──────────────────────────────────
  // These are global defaults that apply to every page.
  // Static values only — for reactive/data-driven meta, use useHead()
  // or useSeoMeta() inside pages.
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',

      // %s is replaced by the title set in each page's useHead() / useSeoMeta()
      titleTemplate: '%s | Tokobaju',

      // Default title shown when no page sets its own
      title: 'Tokobaju',

      // <html lang="id"> — important for search engine language detection
      htmlAttrs: { lang: 'id' },

      meta: [
        // SEO: tell search engines to index and follow all links
        { name: 'robots', content: 'index, follow' },

        // PWA: sets the browser chrome colour on mobile
        { name: 'theme-color', content: '#365F91' },

        // Open Graph: site-level defaults (overridden per page)
        { property: 'og:site_name', content: 'Tokobaju' },
        { property: 'og:type',      content: 'website' },

        // Twitter / X card type — summary_large_image shows a big preview image
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@tokobaju' }
      ],

      link: [
        // Favicon — placed in /public/favicon.png
        { rel: 'icon', type: 'image/png', href: '/favicon.png' }
      ]
    }
  },

  typescript: {
    strict: true
  },

  compatibilityDate: '2024-11-01'
})
