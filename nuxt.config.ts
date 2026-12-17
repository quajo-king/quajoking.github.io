import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxtjs/seo'],
  skewProtection: false,
  css: ['~/assets/css/main.css'],
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],
  vite: {
    plugins: [tailwindcss({
      optimize: {
        minify: true,
      }
    })]
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'theme-color', content: '#f7f8f5', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#070b1a', media: '(prefers-color-scheme: dark)' },
        { name: 'author', content: 'Kingsley Osei Opoku' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.png', sizes: '192x192' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.png', sizes: '192x192' },
      ]
    }
  },
  site: {
    url: 'https://kingsley.softviewghana.com',
    name: 'Kingsley Osei Opoku',
    description: 'Portfolio of Kingsley Osei Opoku, a full-stack software engineer and systems builder in Accra, Ghana, creating maintainable business software and web applications.'
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false }
})
