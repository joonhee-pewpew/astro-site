import { c as createComponent, a as createAstro, r as renderComponent, b as renderHead, d as renderSlot, e as renderScript, f as renderTemplate, m as maybeRenderHead, g as addAttribute } from './astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { $ as $$MainHead, a as $$Nav, b as $$Footer, c as $$Icon } from './Nav_CC6IJwxR.mjs';
/* empty css                          */
import 'clsx';

const $$Astro$1 = createAstro();
const $$BaseLayout2 = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$BaseLayout2;
  const { title, description } = Astro2.props;
  return renderTemplate`<html lang="en" data-astro-cid-2hq4klld> <head>${renderComponent($$result, "MainHead", $$MainHead, { "title": title, "description": description, "data-astro-cid-2hq4klld": true })}${renderHead()}</head> <body data-astro-cid-2hq4klld> <div class="stack backgrounds" data-astro-cid-2hq4klld> ${renderComponent($$result, "Nav", $$Nav, { "data-astro-cid-2hq4klld": true })} ${renderSlot($$result, $$slots["default"])} ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-2hq4klld": true })} </div> <a href="/assets/cheonssi2.jpg" target="_blank" data-astro-cid-2hq4klld> <img src="/assets/cheonssi.jpg" alt="Cheonssi" class="cookie-avatar" data-astro-cid-2hq4klld> </a> ${renderScript($$result, "/portfolio/zapping-zenith/src/layouts/BaseLayout2.astro?astro&type=script&index=0&lang.ts")}  </body> </html>`;
}, "/portfolio/zapping-zenith/src/layouts/BaseLayout2.astro", void 0);

const $$Astro = createAstro();
const $$CallToAction = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$CallToAction;
  const { href } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")} data-astro-cid-balv45lp>${renderSlot($$result, $$slots["default"])}</a> `;
}, "/portfolio/zapping-zenith/src/components/CallToAction.astro", void 0);

const $$ContactCTA = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<aside data-astro-cid-rcdzuq3a> <h2 data-astro-cid-rcdzuq3a>Interested in PEWPEW STUDIO?</h2> ${renderComponent($$result, "CallToAction", $$CallToAction, { "href": "/contact", "data-astro-cid-rcdzuq3a": true }, { "default": ($$result2) => renderTemplate` <strong class="cta-bold" data-astro-cid-rcdzuq3a>PEWPEW STUDIO</strong> ${renderComponent($$result2, "Icon", $$Icon, { "icon": "paper-plane-tilt", "size": "1.2em", "data-astro-cid-rcdzuq3a": true })} ` })} </aside> `;
}, "/portfolio/zapping-zenith/src/components/ContactCTA.astro", void 0);

export { $$BaseLayout2 as $, $$ContactCTA as a, $$CallToAction as b };
