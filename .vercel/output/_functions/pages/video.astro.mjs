import { c as createComponent, r as renderComponent, f as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout2, a as $$ContactCTA } from '../chunks/ContactCTA_BWCPiNUl.mjs';
import { $ as $$Hero } from '../chunks/Hero_CXpbMnmB.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Video = createComponent(($$result, $$props, $$slots) => {
  Array.from({ length: 6 }, (_, i) => `/assets/Video/Film/Film00${i + 1}.jpg`);
  Array.from({ length: 6 }, (_, i) => `/assets/Video/Short/Short00${i + 1}.jpg`);
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout2, { "title": "Video Portfolio | PEWPEW", "description": "Our film and short-form works", "data-astro-cid-mnpmyww2": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="stack gap-20" data-astro-cid-mnpmyww2> <main class="wrapper stack gap-16" data-astro-cid-mnpmyww2> ${renderComponent($$result2, "Hero", $$Hero, { "title": "Video Portfolio", "align": "center", "data-astro-cid-mnpmyww2": true })} <div class="back-button-wrapper extra-margin-bottom" data-astro-cid-mnpmyww2> <a href="/" class="back-button home-button theme-aware" data-astro-cid-mnpmyww2>Home</a> </div> <section data-astro-cid-mnpmyww2> <div class="centered-section" data-astro-cid-mnpmyww2> <h2 data-astro-cid-mnpmyww2>Film</h2> </div> <div class="video-section-container" data-astro-cid-mnpmyww2> <ul class="video-grid" data-astro-cid-mnpmyww2> ${Array.from({ length: 9 }).map((_, i) => renderTemplate`<li data-astro-cid-mnpmyww2> <div class="video-placeholder" data-astro-cid-mnpmyww2> <iframe width="100%" height="100%" src="" title="Film Video Placeholder" frameborder="0" allowfullscreen data-astro-cid-mnpmyww2></iframe> </div> </li>`)} </ul> </div> <div class="lets-see-wrapper tighter" data-astro-cid-mnpmyww2> <a href="/video/film" class="lets-see-button" data-astro-cid-mnpmyww2>Let’s see PEWPEW Film →</a> </div> </section> <section class="shorts-section" data-astro-cid-mnpmyww2> <div class="centered-section" data-astro-cid-mnpmyww2> <h2 data-astro-cid-mnpmyww2>Shorts</h2> </div> <div class="video-section-container" data-astro-cid-mnpmyww2> <ul class="shorts-grid" data-astro-cid-mnpmyww2> ${Array.from({ length: 8 }).map((_, i) => renderTemplate`<li data-astro-cid-mnpmyww2> <div class="vertical-video-placeholder" data-astro-cid-mnpmyww2> <iframe width="100%" height="100%" src="" title="Short Video Placeholder" frameborder="0" allowfullscreen data-astro-cid-mnpmyww2></iframe> </div> </li>`)} </ul> </div> <div class="lets-see-wrapper tighter" data-astro-cid-mnpmyww2> <a href="/video/shorts" class="lets-see-button" data-astro-cid-mnpmyww2>Let’s see PEWPEW Shorts →</a> </div> </section> </main> ${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-mnpmyww2": true })} </div>  ` })}`;
}, "/portfolio/zapping-zenith/src/pages/video.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/video.astro";
const $$url = "/video";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Video,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
