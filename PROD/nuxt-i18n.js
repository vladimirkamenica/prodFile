export default {
    strategy: 'prefix_except_default',
    defaultLocale: 'sr',
    baseUrl: process.env.NODE_ENV == 'production' ? 'https://pijace.com' : 'http://127.0.0.1:5000',
    syncRouteParams : true,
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
    parsePages: false,   // Disable babel parsing
    pages: {
    'kontakt': {
      en: '/about-us', 
      sr:  '/kontakt'    
    },
    'cena-na-pijacama/_products/index':{
      en: '/prices-on-the-markets/:products', 
      sr:  '/cena-na-pijacama/:products'    
    },
    'cena-na-pijaci/_singleproducts/index':{
      en: '/price-on-the-market/:singleproducts', 
      sr:  '/cena-na-pijaci/:singleproducts'  
    },
    'cena/_weeks/index':{
      en: '/price/:weeks', 
      sr:  '/cena/:weeks'  
    },
    // 'kalendar-okota-zivotinja/index' : {
    //   en: false, 
    //   sr:  '/kalendar-okota-zivotinja'  
    // },
    // 'kalendar-okota-zivotinja/_calendar/index': {
    //   en: false,
    //   sr:  '/kalendar-okota-zivotinja/:calendar'  
    // },
}
  }
  