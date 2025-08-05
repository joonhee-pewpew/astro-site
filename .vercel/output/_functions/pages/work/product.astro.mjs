import { c as createComponent, r as renderComponent, f as renderTemplate, m as maybeRenderHead, e as renderScript, g as addAttribute } from '../../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import fs from 'fs';
import path from 'path';
import { $ as $$BaseLayout2, a as $$ContactCTA } from '../../chunks/ContactCTA_BWCPiNUl.mjs';
/* empty css                                      */
export { renderers } from '../../renderers.mjs';

const $$Product = createComponent(($$result, $$props, $$slots) => {
  const maxImages = 100;
  const basePath = "/assets/photogallery/productgallery/";
  const productImages = [];
  for (let i = 1; i <= maxImages; i++) {
    const filename = `image${String(i).padStart(3, "0")}.jpeg`;
    const filepath = path.join(process.cwd(), "public", ...basePath.split("/"), filename);
    if (fs.existsSync(filepath)) {
      productImages.push(basePath + filename);
    }
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout2, { "title": "Product Gallery | PEWPEW Studio", "description": "Product Gallery", "data-astro-cid-uo5etnoe": true }, { "default": ($$result2) => renderTemplate`${maybeRenderHead()}<main class="wrapper stack gap-20" data-astro-cid-uo5etnoe><h1 style="text-align: center;" data-astro-cid-uo5etnoe>Product Photo Portfolio</h1><div style="text-align: center; margin-bottom: 1.5rem;" data-astro-cid-uo5etnoe><a href="/work" class="inline-back-button" data-astro-cid-uo5etnoe>← Back</a></div><div class="gallery-wrapper" data-astro-cid-uo5etnoe><ul class="grid-photos" data-astro-cid-uo5etnoe>${productImages.map((src, i) => renderTemplate`<li data-astro-cid-uo5etnoe><div class="image-container" data-astro-cid-uo5etnoe><img${addAttribute(`/${src.replace(/^\//, "")}`, "src")}${addAttribute(`Product ${i + 1}`, "alt")} loading="lazy" data-astro-cid-uo5etnoe><span class="hover-popup" data-astro-cid-uo5etnoe>View</span></div></li>`)}</ul>${renderScript($$result2, "/portfolio/zapping-zenith/src/pages/work/product.astro?astro&type=script&index=0&lang.ts")}<div id="imageModal" class="modal" data-astro-cid-uo5etnoe><span class="close" data-astro-cid-uo5etnoe>&times;</span><img class="modal-content" id="modalImage" data-astro-cid-uo5etnoe></div></div></main><div style="margin-top: 6rem;" data-astro-cid-uo5etnoe>${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-uo5etnoe": true })}</div>` })}`;
}, "/portfolio/zapping-zenith/src/pages/work/product.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/work/product.astro";
const $$url = "/work/product";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Product,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
