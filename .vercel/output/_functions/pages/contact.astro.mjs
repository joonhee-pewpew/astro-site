import { c as createComponent, r as renderComponent, f as renderTemplate, m as maybeRenderHead, e as renderScript } from '../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout2, a as $$ContactCTA } from '../chunks/ContactCTA_BWCPiNUl.mjs';
import { $ as $$Hero } from '../chunks/Hero_CXpbMnmB.mjs';
/* empty css                                   */
export { renderers } from '../renderers.mjs';

const $$Contact = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout2, { "title": "Contact | PEWPEWSTUDIO", "description": "Reach out to PEWPEWSTUDIO via email or follow on social.", "data-astro-cid-uw5kdbxl": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="wrapper about" data-astro-cid-uw5kdbxl> <div style="display: flex; justify-content: center; margin: 2rem 0;" data-astro-cid-uw5kdbxl> <a href="/" class="back-button home-button theme-aware" data-astro-cid-uw5kdbxl>Home</a> </div> ${renderComponent($$result2, "Hero", $$Hero, { "title": "Contact", "data-astro-cid-uw5kdbxl": true })} <section class="contact-form-section" data-astro-cid-uw5kdbxl> <!-- Contact Form Start --> <form class="contact-form" id="contactForm" data-astro-cid-uw5kdbxl> <label for="name" data-astro-cid-uw5kdbxl>Name</label> <input type="text" id="name" name="name" required placeholder="담당자분 성함을 입력해 주세요." data-astro-cid-uw5kdbxl> <label for="brand" data-astro-cid-uw5kdbxl>Brand</label> <input type="text" id="brand" name="brand" required placeholder="브랜드명을 입력해 주세요." data-astro-cid-uw5kdbxl> <label for="email" data-astro-cid-uw5kdbxl>Email</label> <input type="email" id="email" name="email" required placeholder="이메일 주소를 입력해 주세요." data-astro-cid-uw5kdbxl> <label for="phone" data-astro-cid-uw5kdbxl>Phone</label> <input type="tel" id="phone" name="phone" placeholder="연락 가능한 전화번호를 입력해주세요." data-astro-cid-uw5kdbxl> <label for="message" data-astro-cid-uw5kdbxl>Message</label> <textarea id="message" name="message" rows="5" required placeholder="문의 내용을 입력해 주세요." data-astro-cid-uw5kdbxl></textarea> <button type="submit" data-astro-cid-uw5kdbxl>Send</button> </form> <!-- Contact Form End --> </section> <section class="location-section" data-astro-cid-uw5kdbxl> <h2 data-astro-cid-uw5kdbxl>LOCATION</h2> <div class="location-info" data-astro-cid-uw5kdbxl> <p data-astro-cid-uw5kdbxl> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" class="icon" data-astro-cid-uw5kdbxl> <path stroke-linecap="round" stroke-linejoin="round" fill="none" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" data-astro-cid-uw5kdbxl></path> </svg>
taehyoungking@pewpewstudio.com
</p> <p data-astro-cid-uw5kdbxl> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" class="icon" data-astro-cid-uw5kdbxl> <path stroke-linecap="round" stroke-linejoin="round" fill="none" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" data-astro-cid-uw5kdbxl></path> </svg>
010-9934-2870
</p> <p data-astro-cid-uw5kdbxl> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" class="icon" data-astro-cid-uw5kdbxl> <path stroke-linecap="round" stroke-linejoin="round" fill="none" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" data-astro-cid-uw5kdbxl></path> <path stroke-linecap="round" stroke-linejoin="round" fill="none" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" data-astro-cid-uw5kdbxl></path> </svg>
서울시 성동구 광나루로 204 6층
</p> </div> <div class="map-container" data-astro-cid-uw5kdbxl> <iframe src="https://maps.google.com/maps?q=서울특별시 성동구 광나루로 204 6층&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="400" frameborder="0" allowfullscreen="" loading="lazy" data-astro-cid-uw5kdbxl>
        </iframe> </div> </section> </main> ${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-uw5kdbxl": true })} ${renderScript($$result2, "/portfolio/zapping-zenith/src/pages/contact.astro?astro&type=script&index=0&lang.ts")} ` })}  `;
}, "/portfolio/zapping-zenith/src/pages/contact.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/contact.astro";
const $$url = "/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Contact,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
