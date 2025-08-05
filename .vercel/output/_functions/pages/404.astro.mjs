import { c as createComponent, a as createAstro, r as renderComponent, b as renderHead, d as renderSlot, e as renderScript, f as renderTemplate } from '../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { $ as $$Hero } from '../chunks/Hero_CXpbMnmB.mjs';
import { $ as $$MainHead, a as $$Nav, b as $$Footer } from '../chunks/Nav_CC6IJwxR.mjs';
/* empty css                               */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const { title, description } = Astro2.props;
  return renderTemplate`<html lang="en" data-astro-cid-37fxchfa> <head>${renderComponent($$result, "MainHead", $$MainHead, { "title": title, "description": description, "data-astro-cid-37fxchfa": true })}${renderHead()}</head> <body data-astro-cid-37fxchfa> <div class="stack backgrounds" data-astro-cid-37fxchfa> ${renderComponent($$result, "Nav", $$Nav, { "data-astro-cid-37fxchfa": true })} ${renderSlot($$result, $$slots["default"])} ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-37fxchfa": true })} </div> <a href="/assets/cheonssi2.jpg" target="_blank" data-astro-cid-37fxchfa> <img src="/assets/cheonssi.jpg" alt="Cheonssi" class="cookie-avatar" data-astro-cid-37fxchfa> </a> ${renderScript($$result, "/portfolio/zapping-zenith/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts")}  </body> </html>`;
}, "/portfolio/zapping-zenith/src/layouts/BaseLayout.astro", void 0);

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Not Found", "description": "404 Error \u2014 this page was not found" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Hero", $$Hero, { "title": "Page Not Found", "tagline": "Not found" })} ` })}`;
}, "/portfolio/zapping-zenith/src/pages/404.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$404,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
