import { c as createComponent, r as renderComponent, f as renderTemplate, m as maybeRenderHead } from '../../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout2, a as $$ContactCTA } from '../../chunks/ContactCTA_BWCPiNUl.mjs';
/* empty css                                     */
export { renderers } from '../../renderers.mjs';

const $$Shorts = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout2, { "title": "PEWPEW Shorts", "description": "Explore PEWPEW's film portfolio.", "data-astro-cid-zhrymicz": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="wrapper stack gap-16" data-astro-cid-zhrymicz> <h1 class="title" data-astro-cid-zhrymicz>PEWPEW Shorts</h1> <div class="back-button-wrapper" data-astro-cid-zhrymicz> <a href="/video" class="back-button" data-astro-cid-zhrymicz>← Back</a> </div> <section class="video-grid" data-astro-cid-zhrymicz> <div class="video-container" data-astro-cid-zhrymicz> <iframe width="100%" height="100%" src="https://www.youtube.com/embed/lIuvdHgc96U" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen data-astro-cid-zhrymicz>
        </iframe> </div> ${Array.from({ length: 15 }).map(() => renderTemplate`<div class="video-container placeholder" data-astro-cid-zhrymicz></div>`)} </section> <div class="contact-cta-wrapper" data-astro-cid-zhrymicz></div> </main> ${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-zhrymicz": true })} ` })} `;
}, "/portfolio/zapping-zenith/src/pages/video/shorts.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/video/shorts.astro";
const $$url = "/video/shorts";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Shorts,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
