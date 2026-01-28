// https://nuxt.com/docs/api/configuration/nuxt-config
import { visualizer } from "rollup-plugin-visualizer"

export default defineNuxtConfig({
  spaLoadingTemplate: false,
  ssr: true,
vite: {
   ssr: { external: ['form-data'] },
   resolve: {
      alias: {
        'form-data': 'form-data/lib/form_data.js',
      },
    },
    server: {
      allowedHosts: [
        'postally-predacious-thalia.ngrok-free.dev'
      ]
    },
    plugins: [
      visualizer({
        filename: "./.nuxt/stats.html",
        open: true,
        gzipSize: true,
        brotliSize: true,
      }),
    ],
  },
  devServer: {
    port: process.env.NODE_ENV === 'production' ? 5000 : 5000,
    host: '127.0.0.1'
  },

  app: {
    head: {
      htmlAttrs: { dir: 'ltr', lang: 'sr-RS' },
      title: 'Cene na pijacama - stoka, voće, povrće, žitarice',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, user-scalable=no' },
        { name: 'apple-mobile-web-app-title', content: 'Cene na pijacama - stoka, voće, povrće, žitarice' },
        { name: 'author', content: 'Esenca software' },
        {
          name: 'description',
          content:
            'Cena voća, povrća, stoke, žitarica na pijacama. Bolesti, korovi, insekti, zaštita od bolesti. Imena životinja. Kalendar okota životinja, zelenih i stočnih pijaca.',
        },

        // OpenGraph (property)
        {
          property: 'og:description',
          content:
            'Cena voća, povrća, stoke, žitarica na pijacama. Bolesti, korovi, insekti, zaštita od bolesti. Imena životinja. Kalendar okota životinja, zelenih i stočnih pijaca.',
        },
        { property: 'og:title', content: 'Cene na pijacama - stoka, voće, povrće, žitarice' },
        { property: 'og:image', content: '/icon-384x384.png' },
        { property: 'og:url', content: 'https://pijace.com' },
        { property: 'og:site_name', content: 'Cene na pijacama' },

        { name: 'theme-color', content: '#FFFFFF' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'google-site-verification', content: 'X-TT-q1VhmFaQNcpKYIZHg7e7IbETw2KelKSUef7-rs' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/icon-256x256.png' },
      ],

      // Ako želiš globalno (na svim stranicama) – odkomentariši:
      // script: [
      //   {
      //     src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
      //     async: true,
      //     'data-ad-client': 'ca-pub-9600750642603999',
      //   },
      // ],
    },
  },

  modules: ["@nuxt/content",
             "@pinia/nuxt",
             "@nuxtjs/google-fonts",
             "@sidebase/nuxt-session",
             "@nuxt/image", //  '@nuxtjs/google-adsense'
             "@nuxtjs/i18n",
             '@nuxtjs/device',
             'dayjs-nuxt',
             'nuxt-gtag', // '@nuxtjs/google-adsense'
             '@bootstrap-vue-next/nuxt',
             '@stefanobartoletti/nuxt-social-share'
            // 'nuxt-delay-hydration'
 
 
            ],

  // googleAdsense: {
  //   id: 'ca-pub-9600750642603999',
  //   onPageLoad: true, // this is required to be true for our ads to show in our
  //   pageLevelAds: false,
  //   test: false  // if we are using development env. the test variable will help us to show where your ads will appear
  // },
  // delayHydration: {
  //   mode: 'mount',
  //   debug: process.env.NODE_ENV === 'development'
  // },
 
//  nuxtRateLimit: {
  //  routes: {
    //  '/**': {
      //  maxRequests: 450,
        //intervalSeconds: 60,
     // },
    //},
  ///},
 
  // builder:"webpack",
  // css: [
  //   "bootstrap-vue-next/dist/bootstrap-vue-next.css",
  //   "~/assets/scss/app.scss",
  //   "simplebar/dist/simplebar.css"
  // ],
  // webpack: {
  //   extractCSS: true,
  //   optimization: {
  //     splitChunks: {
  //       cacheGroups: {
  //         styles: {
  //           name: 'styles',
  //           test: /\.(css|vue)$/,
  //           chunks: 'all',
  //           enforce: true
  //         }
  //       }
  //     }
  //   }
  // },
 
 
  //  nuxtRateLimit: {
  //   routes: {
  //     '/**': {
  //       maxRequests: 450,
  //       intervalSeconds: 60,
  //     },
  //   },
  // },
 

  gtag: {
    enabled: process.env.NODE_ENV === 'production',
    id: 'G-YW00G65RHS'
  },

  dayjs: {
    locales: ['sr', 'en'],
    defaultLocale: 'sr',
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'sr',
    detectBrowserLanguage: false,
    locales: [
      {
        code: 'sr',
        iso: 'sr-RS',
        isCatchallLocale: true
      },
      {
        code: 'en',
        iso: 'en-US'
      }

    ],
    customRoutes: 'config',
    pages: {
    'kontakt': {
      en: '/about-us',
      sr:  '/kontakt'
    },
    'cena-na-pijacama/[products]/index':{
      en: '/prices-on-the-markets/[products]',
      sr:  '/cena-na-pijacama/[products]'
    },
    'cena-na-pijaci/[singleproducts]/index':{
      en: '/price-on-the-market/[singleproducts]',
      sr:  '/cena-na-pijaci/[singleproducts]'
    },
    'cena/[weeks]/index':{
      en: '/price/[weeks]',
      sr:  '/cena/[weeks]'
    },

  },
    vueI18n: './i18n.config.ts' // if you are using custom path, default
  },

  session: {
    isEnabled: true,
    session: {
      // Sessions expire after 600 seconds = 10 minutes
      expiryInSeconds: 600 * 1000,
      // Session ids are 64 characters long
      idLength: 64,
      // All session data is stored in a "sub-storage" that uses the `sessions` prefix
      storePrefix: 'sessions',
      // The session cookie same site policy is `lax`
      cookieSameSite: 'lax',
      // `Secure` attribute of session cookie is set to `true`
      cookieSecure: false,
      // `HttpOnly` attribute of session cookie is set to `true`
      cookieHttpOnly: false,
      // In-memory storage is used (these are `unjs/unstorage` options)
      storageOptions: {
          driver: 'memory',
          options: {}
      },
      // The request-domain is strictly used for the cookie, no sub-domains allowed
      domain: false,
      // Sessions aren't pinned to the user's IP address
      ipPinning: false,
      // Expiration of the sessions are not reset to the original expiryInSeconds on every request
      rolling: false
    },
    api: {
      // The API is enabled
      isEnabled: true,
      // `PATCH, GET, POST, DELETE /api/session` HTTP requests are possible
      methods: ['patch', 'get', 'post', 'delete'],
      // The sessions endpoints are mounted at `/api/session`
      basePath: '/v2/api/session'
    }
  },

  pinia: {
    autoImports: ["defineStore"]
  },
 

  plugins: [
    '~/plugins/api-auth.ts',
    '~/plugins/api',
    //'~/plugins/auth-user.server',
   // '~/plugins/auth-customer.server',
    '~/plugins/vue.multiselect.client',
    '~/plugins/vue-awesome-paginate',
    '~/plugins/vue-select.client',
    '~/plugins/vue.draggable.client',
    //'~/plugins/apexcharts.client.ts',
   // '~/plugins/loading.ts',
    '~/plugins/vuevideoplayer.client',
    //'~/plugins/vue-adsense.client',
  //  '~/plugins/error-handler',
    //'~/plugins/get-prices.server',
     '~/plugins/swiper.client',
     '~/plugins/vue-slider.client'
  ],

  css: [
   // "bootstrap-vue-next/dist/bootstrap-vue-next.css",
    "~/assets/scss/app.scss",
    'swiper/css',
    'swiper/css/navigation',
    'swiper/css/pagination'
  //  "simplebar/dist/simplebar.css"
  ],

  alias: {
    assets: "/assets",
    public: "/public"
  },

  googleFonts: {
    families: {
      Poppins: [300, 400, 500, 600, 700],
      Inter: [300, 400, 500, 600, 700],
      "Open+Sans": [300, 400, 500, 600, 700],
      Nunito: [300, 400, 500, 600, 700],
      Karla: [300, 400, 500, 600, 700],
      Gantari: [300, 400, 500, 600, 700]
    },
    display: "swap"
  },

  experimental: {
    renderJsonPayloads: false,
    inlineSSRStyles: false,
  },

  runtimeConfig: {
    public: {
      API_BASE: process.env.NODE_ENV === 'production' ? 'https://api.pijace.com/' : 'http://127.0.0.1:5000',
      API_BASE_URL: process.env.NODE_ENV === 'production' ? 'https://api.pijace.com/' : 'http://127.0.0.1:8000/api',
      API_BASE_URL_WEB: process.env.NODE_ENV === 'production' ? 'https://api.pijace.com/' : 'http://127.0.0.1:8000',
      API_BASE_URL_IMG: process.env.NODE_ENV === 'production' ? 'https://api.pijace.com/' : 'http://127.0.0.1:8000',
      isProdMode:  process.env.NODE_ENV === 'production',
      ADSENSE_CLIENT: 'ca-pub-9600750642603999',
    }
  },

  compatibilityDate: '2025-27-01'
});
