import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_VmQ2gSfo.mjs';
import { manifest } from './manifest_DXGW_i3a.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/api/sendemail.astro.mjs');
const _page3 = () => import('./pages/contact.astro.mjs');
const _page4 = () => import('./pages/pewpew.astro.mjs');
const _page5 = () => import('./pages/schedule.astro.mjs');
const _page6 = () => import('./pages/video/film.astro.mjs');
const _page7 = () => import('./pages/video/shorts.astro.mjs');
const _page8 = () => import('./pages/video.astro.mjs');
const _page9 = () => import('./pages/work/food.astro.mjs');
const _page10 = () => import('./pages/work/living.astro.mjs');
const _page11 = () => import('./pages/work/model.astro.mjs');
const _page12 = () => import('./pages/work/product.astro.mjs');
const _page13 = () => import('./pages/work.astro.mjs');
const _page14 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/api/sendEmail.js", _page2],
    ["src/pages/contact.astro", _page3],
    ["src/pages/PEWPEW.astro", _page4],
    ["src/pages/schedule.astro", _page5],
    ["src/pages/video/film.astro", _page6],
    ["src/pages/video/shorts.astro", _page7],
    ["src/pages/video.astro", _page8],
    ["src/pages/work/food.astro", _page9],
    ["src/pages/work/living.astro", _page10],
    ["src/pages/work/model.astro", _page11],
    ["src/pages/work/product.astro", _page12],
    ["src/pages/work.astro", _page13],
    ["src/pages/index.astro", _page14]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./_noop-actions.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "8a1ffaf0-4bdb-417c-90c0-b37c51f05b73",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
