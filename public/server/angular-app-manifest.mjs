
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/profile"
  },
  {
    "renderMode": 2,
    "route": "/productlist"
  },
  {
    "renderMode": 2,
    "route": "/productcatalog"
  },
  {
    "renderMode": 2,
    "route": "/productsearch"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5087, hash: 'f5edad3a63020e7547647fc49ea6f7177c1b36b4e305b76edb3305fabf288ca0', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1059, hash: '9197c47c5cc8df398dc3c584c8068bf38526d35d52498c7ba3c93bff6cb886a2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'productlist/index.html': {size: 45610, hash: '0ed9ba9929b88370afbcf57c93d4740c349c060e28a0d241826de17dccfb455a', text: () => import('./assets-chunks/productlist_index_html.mjs').then(m => m.default)},
    'index.html': {size: 49322, hash: '5fa1821c9df781454b3f770a977a4dc96be21d5f75a4922e64f26b3c05bbf033', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 42946, hash: '77836646435fa75e60b8d8552a65b6f7e7ee3dffe47aaf43228585aece8613de', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 43489, hash: '0d96c56d64d1e3c68fda18e65e57408ef4a3f93b07e1454cc6730b755bb0df5c', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'productcatalog/index.html': {size: 43675, hash: 'a581f13907040313d66d588020b28f858364a127244e96a9c1076bc539f2ed51', text: () => import('./assets-chunks/productcatalog_index_html.mjs').then(m => m.default)},
    'productsearch/index.html': {size: 41978, hash: '17ed65d2b5787ed2c2c4871ff59af106c7bbc1ac4b028dd0eeb83168ae55d04d', text: () => import('./assets-chunks/productsearch_index_html.mjs').then(m => m.default)},
    'profile/index.html': {size: 50838, hash: '01a0b3283664d13dfc1023651b5dba247b8a31ef9c0ff1eb24b32e7a0e60f819', text: () => import('./assets-chunks/profile_index_html.mjs').then(m => m.default)},
    'styles-VRDYZCWE.css': {size: 230966, hash: 'yJEOwb9t5lw', text: () => import('./assets-chunks/styles-VRDYZCWE_css.mjs').then(m => m.default)}
  },
};
