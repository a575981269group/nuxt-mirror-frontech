// Nuxt 3 rebuild of https://www.frontech.com/ — mirrored markup, stylesheets and assets.
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  app: {
    head: {
      title: "Frontech Brake - ODM & OEM Brake Pads And Discs Manufacturer, Supplier",
      htmlAttrs: { lang: 'en' },
      bodyAttrs: {},
      link: [
    { rel: 'stylesheet', href: '/frontech/assets/inline-1.css' },
      ],
    },
  },
})
