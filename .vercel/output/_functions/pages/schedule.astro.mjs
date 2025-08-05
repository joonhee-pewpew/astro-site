import { c as createComponent, r as renderComponent, f as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout2, a as $$ContactCTA } from '../chunks/ContactCTA_BWCPiNUl.mjs';
/* empty css                                    */
export { renderers } from '../renderers.mjs';

const $$Schedule = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$BaseLayout2, { "style": "padding-bottom: 4rem;", "data-astro-cid-xjqxvez7": true }, { "default": ($$result2) => renderTemplate`${maybeRenderHead()}<div style="padding: 2rem 1rem; text-align: center;" data-astro-cid-xjqxvez7><a href="/" class="back-button home-button theme-aware" data-astro-cid-xjqxvez7>Home</a></div><section style="padding: 2rem 1rem 4rem 1rem; text-align: center; background-color: transparent;" data-astro-cid-xjqxvez7><h1 class="schedule-heading" data-astro-cid-xjqxvez7>Schedule</h1><div style="background: white; padding: 2rem; border-radius: 1rem; max-width: 960px; margin: 0 auto;" data-astro-cid-xjqxvez7><iframe src="https://calendar.worksmobile.com/publicCalendar?publishedKey=5c9b2a5ae43b2f4cb93833c15d9815fab9a48eeba23b105330088cc78578cf9167277067f92b3655d32f15333bac3f7030b4ec86eb15dc38&rd=300114474&rl=24101" width="100%" height="1000" frameborder="0" style="border: none; display: block;" data-astro-cid-xjqxvez7>
      </iframe></div></section>${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-xjqxvez7": true })}` })}`;
}, "/portfolio/zapping-zenith/src/pages/schedule.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/schedule.astro";
const $$url = "/schedule";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Schedule,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
