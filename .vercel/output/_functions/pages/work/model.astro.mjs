import { c as createComponent, r as renderComponent, f as renderTemplate, m as maybeRenderHead, e as renderScript, g as addAttribute } from '../../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import fs from 'fs';
import path from 'path';
import { $ as $$BaseLayout2, a as $$ContactCTA } from '../../chunks/ContactCTA_BWCPiNUl.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Model = createComponent(($$result, $$props, $$slots) => {
  const maxImages = 100;
  const basePath = "/assets/photogallery/modelgallery/";
  const productImages = [];
  for (let i = 1; i <= maxImages; i++) {
    const filename = `image${String(i).padStart(3, "0")}.jpeg`;
    const filepath = path.join(process.cwd(), "public", ...basePath.split("/"), filename);
    if (fs.existsSync(filepath)) {
      productImages.push(basePath + filename);
    }
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout2, { "title": "Product Gallery | PEWPEW Studio", "description": "Product Gallery", "data-astro-cid-4oh7fldy": true }, { "default": ($$result2) => renderTemplate`${maybeRenderHead()}<main class="wrapper stack gap-20" data-astro-cid-4oh7fldy><h1 style="text-align: center;" data-astro-cid-4oh7fldy>Model Photo Portfolio</h1><div style="text-align: center; margin-bottom: 1.5rem;" data-astro-cid-4oh7fldy><a href="/work" class="inline-back-button" data-astro-cid-4oh7fldy>← Back</a></div><div class="gallery-wrapper" data-astro-cid-4oh7fldy><ul class="grid-photos" data-astro-cid-4oh7fldy>${productImages.map((src, i) => renderTemplate`<li data-astro-cid-4oh7fldy><div class="image-container" data-astro-cid-4oh7fldy><img${addAttribute(`/${src.replace(/^\//, "")}`, "src")}${addAttribute(`Product ${i + 1}`, "alt")} loading="lazy" data-astro-cid-4oh7fldy><span class="hover-popup" data-astro-cid-4oh7fldy>View</span></div></li>`)}</ul>${renderScript($$result2, "/portfolio/zapping-zenith/src/pages/work/model.astro?astro&type=script&index=0&lang.ts")}<div id="imageModal" class="modal" data-astro-cid-4oh7fldy><span class="close" data-astro-cid-4oh7fldy>&times;</span><img class="modal-content" id="modalImage" data-astro-cid-4oh7fldy></div>${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-4oh7fldy": true })}</div></main>` })}`;
}, "/portfolio/zapping-zenith/src/pages/work/model.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/work/model.astro";
const $$url = "/work/model";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Model,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
