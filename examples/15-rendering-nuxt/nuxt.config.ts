export default defineNuxtConfig({
  app: { head: { htmlAttrs: { lang: 'ru' } } },
  ssr: process.env.DEMO_CSR !== '1',
  buildDir: process.env.DEMO_CSR === '1' ? '.nuxt-csr' : '.nuxt',
  devtools: { enabled: false },
  nitro: { prerender: { routes: process.env.DEMO_STATIC ? ['/events/vue-meetup'] : [] } }
})
