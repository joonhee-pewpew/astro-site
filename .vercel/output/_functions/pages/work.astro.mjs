import { c as createComponent, r as renderComponent, f as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout2, a as $$ContactCTA } from '../chunks/ContactCTA_BWCPiNUl.mjs';
import { $ as $$Grid } from '../chunks/Grid_CvptZI9g.mjs';
import { $ as $$Hero } from '../chunks/Hero_CXpbMnmB.mjs';
/* empty css                                */
export { renderers } from '../renderers.mjs';

const $$Work = createComponent(($$result, $$props, $$slots) => {
  const productImages = Array.from({ length: 8 }, (_, i) => `/assets/Photo/product/Product00${i + 1}.jpeg`);
  const modelImages = Array.from({ length: 8 }, (_, i) => `/assets/Photo/Model/Model00${i + 1}.jpeg`);
  const foodImages = Array.from({ length: 8 }, (_, i) => `/assets/Photo/food/Food00${i + 1}.jpeg`);
  const brandImages = Array.from({ length: 8 }, (_, i) => `/assets/Photo/brand/Brand00${i + 1}.jpeg`);
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout2, { "title": "My Work | Jeanine White", "description": "Learn about Jeanine White's most recent projects", "data-astro-cid-jljc7dey": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="stack gap-20" data-astro-cid-jljc7dey> <main class="wrapper stack gap-16" data-astro-cid-jljc7dey> ${renderComponent($$result2, "Hero", $$Hero, { "title": "Photo Portpolio", "align": "center", "data-astro-cid-jljc7dey": true })} <div class="back-button-wrapper" data-astro-cid-jljc7dey> <a href="/" class="back-button theme-aware" data-astro-cid-jljc7dey>Home</a> </div> <section data-astro-cid-jljc7dey> <h2 data-astro-cid-jljc7dey>Product</h2> <div class="grid-photo-wrapper" data-astro-cid-jljc7dey> <a href="/work/product" class="grid-photo-link" data-label="Product Photo" data-astro-cid-jljc7dey> ${renderComponent($$result2, "Grid", $$Grid, { "variant": "photo", "data-astro-cid-jljc7dey": true }, { "default": ($$result3) => renderTemplate` <ul class="grid-photos" data-astro-cid-jljc7dey> ${productImages.map((src, index) => renderTemplate`<li data-astro-cid-jljc7dey><img${addAttribute(src, "src")}${addAttribute(`Product ${index + 1}`, "alt")} loading="lazy" data-astro-cid-jljc7dey></li>`)} </ul> ` })} </a> </div> </section> <section data-astro-cid-jljc7dey> <h2 data-astro-cid-jljc7dey>Model</h2> <div class="gri d-photo-wrapper" data-astro-cid-jljc7dey> <a href="/work/model" class="grid-photo-link" data-label="Model Photo" data-astro-cid-jljc7dey> ${renderComponent($$result2, "Grid", $$Grid, { "variant": "photo", "data-astro-cid-jljc7dey": true }, { "default": ($$result3) => renderTemplate` <ul class="grid-photos" data-astro-cid-jljc7dey> ${modelImages.map((src, index) => renderTemplate`<li data-astro-cid-jljc7dey><img${addAttribute(src, "src")}${addAttribute(`Model ${index + 1}`, "alt")} loading="lazy" data-astro-cid-jljc7dey></li>`)} </ul> ` })} </a> </div> </section> <section data-astro-cid-jljc7dey> <h2 data-astro-cid-jljc7dey>Food</h2> <div class="grid-photo-wrapper" data-astro-cid-jljc7dey> <a href="/work/food" class="grid-photo-link" data-label="Food Photo" data-astro-cid-jljc7dey> ${renderComponent($$result2, "Grid", $$Grid, { "variant": "photo", "data-astro-cid-jljc7dey": true }, { "default": ($$result3) => renderTemplate` <ul class="grid-photos" data-astro-cid-jljc7dey> ${foodImages.map((src, index) => renderTemplate`<li data-astro-cid-jljc7dey><img${addAttribute(src, "src")}${addAttribute(`Food ${index + 1}`, "alt")} loading="lazy" data-astro-cid-jljc7dey></li>`)} </ul> ` })} </a> </div> </section> <section data-astro-cid-jljc7dey> <h2 data-astro-cid-jljc7dey>Living</h2> <div class="grid-photo-wrapper" data-astro-cid-jljc7dey> <a href="/work/living" class="grid-photo-link" data-label="Living Photo" data-astro-cid-jljc7dey> ${renderComponent($$result2, "Grid", $$Grid, { "variant": "photo", "data-astro-cid-jljc7dey": true }, { "default": ($$result3) => renderTemplate` <ul class="grid-photos" data-astro-cid-jljc7dey> ${brandImages.map((src, index) => renderTemplate`<li data-astro-cid-jljc7dey><img${addAttribute(src, "src")}${addAttribute(`Brand ${index + 1}`, "alt")} loading="lazy" data-astro-cid-jljc7dey></li>`)} </ul> ` })} </a> </div> </section> </main> ${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-jljc7dey": true })} </div> ` })} `;
}, "/portfolio/zapping-zenith/src/pages/work.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/work.astro";
const $$url = "/work";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Work,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
