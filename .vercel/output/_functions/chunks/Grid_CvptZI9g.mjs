import { c as createComponent, a as createAstro, m as maybeRenderHead, g as addAttribute, d as renderSlot, f as renderTemplate } from './astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */

const $$Astro = createAstro();
const $$Grid = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Grid;
  const { variant } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<ul${addAttribute(["grid", { offset: variant === "offset", small: variant === "small", photo: variant === "photo" }], "class:list")} data-astro-cid-vc5tsdmu> ${renderSlot($$result, $$slots["default"])} </ul> `;
}, "/portfolio/zapping-zenith/src/components/Grid.astro", void 0);

export { $$Grid as $ };
