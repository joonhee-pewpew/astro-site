import { A as AstroError, U as UnknownContentCollectionError, c as createComponent, R as RenderUndefinedEntryError, u as unescapeHTML, f as renderTemplate, h as renderUniqueStylesheet, i as renderScriptElement, j as createHeadAndContent, r as renderComponent, m as maybeRenderHead, a as createAstro } from '../chunks/astro/server_BHdzl-Gv.mjs';
import 'kleur/colors';
import { escape } from 'html-escaper';
import { Traverse } from 'neotraverse/modern';
import pLimit from 'p-limit';
import { z } from 'zod';
import { r as removeBase, i as isRemotePath, p as prependForwardSlash } from '../chunks/path_JRU2J8bK.mjs';
import { V as VALID_INPUT_FORMATS } from '../chunks/consts_BmVDRGlB.mjs';
import * as devalue from 'devalue';
import { $ as $$BaseLayout2, b as $$CallToAction, a as $$ContactCTA } from '../chunks/ContactCTA_BWCPiNUl.mjs';
import { $ as $$Grid } from '../chunks/Grid_CvptZI9g.mjs';
import { $ as $$Hero } from '../chunks/Hero_CXpbMnmB.mjs';
import { c as $$Icon } from '../chunks/Nav_CC6IJwxR.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const CONTENT_IMAGE_FLAG = "astroContentImageFlag";
const IMAGE_IMPORT_PREFIX = "__ASTRO_IMAGE_";

function imageSrcToImportId(imageSrc, filePath) {
  imageSrc = removeBase(imageSrc, IMAGE_IMPORT_PREFIX);
  if (isRemotePath(imageSrc)) {
    return;
  }
  const ext = imageSrc.split(".").at(-1)?.toLowerCase();
  if (!ext || !VALID_INPUT_FORMATS.includes(ext)) {
    return;
  }
  const params = new URLSearchParams(CONTENT_IMAGE_FLAG);
  if (filePath) {
    params.set("importer", filePath);
  }
  return `${imageSrc}?${params.toString()}`;
}

class ImmutableDataStore {
  _collections = /* @__PURE__ */ new Map();
  constructor() {
    this._collections = /* @__PURE__ */ new Map();
  }
  get(collectionName, key) {
    return this._collections.get(collectionName)?.get(String(key));
  }
  entries(collectionName) {
    const collection = this._collections.get(collectionName) ?? /* @__PURE__ */ new Map();
    return [...collection.entries()];
  }
  values(collectionName) {
    const collection = this._collections.get(collectionName) ?? /* @__PURE__ */ new Map();
    return [...collection.values()];
  }
  keys(collectionName) {
    const collection = this._collections.get(collectionName) ?? /* @__PURE__ */ new Map();
    return [...collection.keys()];
  }
  has(collectionName, key) {
    const collection = this._collections.get(collectionName);
    if (collection) {
      return collection.has(String(key));
    }
    return false;
  }
  hasCollection(collectionName) {
    return this._collections.has(collectionName);
  }
  collections() {
    return this._collections;
  }
  /**
   * Attempts to load a DataStore from the virtual module.
   * This only works in Vite.
   */
  static async fromModule() {
    try {
      const data = await import('../chunks/_astro_data-layer-content_BRDP9YVL.mjs');
      if (data.default instanceof Map) {
        return ImmutableDataStore.fromMap(data.default);
      }
      const map = devalue.unflatten(data.default);
      return ImmutableDataStore.fromMap(map);
    } catch {
    }
    return new ImmutableDataStore();
  }
  static async fromMap(data) {
    const store = new ImmutableDataStore();
    store._collections = data;
    return store;
  }
}
function dataStoreSingleton() {
  let instance = void 0;
  return {
    get: async () => {
      if (!instance) {
        instance = ImmutableDataStore.fromModule();
      }
      return instance;
    },
    set: (store) => {
      instance = store;
    }
  };
}
const globalDataStore = dataStoreSingleton();

const __vite_import_meta_env__ = {"ASSETS_PREFIX": undefined, "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "SITE": undefined, "SSR": true};
function createCollectionToGlobResultMap({
  globResult,
  contentDir
}) {
  const collectionToGlobResultMap = {};
  for (const key in globResult) {
    const keyRelativeToContentDir = key.replace(new RegExp(`^${contentDir}`), "");
    const segments = keyRelativeToContentDir.split("/");
    if (segments.length <= 1) continue;
    const collection = segments[0];
    collectionToGlobResultMap[collection] ??= {};
    collectionToGlobResultMap[collection][key] = globResult[key];
  }
  return collectionToGlobResultMap;
}
z.object({
  tags: z.array(z.string()).optional(),
  maxAge: z.number().optional(),
  lastModified: z.date().optional()
});
function createGetCollection({
  contentCollectionToEntryMap,
  dataCollectionToEntryMap,
  getRenderEntryImport,
  cacheEntriesByCollection,
  liveCollections
}) {
  return async function getCollection(collection, filter) {
    if (collection in liveCollections) {
      throw new AstroError({
        ...UnknownContentCollectionError,
        message: `Collection "${collection}" is a live collection. Use getLiveCollection() instead of getCollection().`
      });
    }
    const hasFilter = typeof filter === "function";
    const store = await globalDataStore.get();
    let type;
    if (collection in contentCollectionToEntryMap) {
      type = "content";
    } else if (collection in dataCollectionToEntryMap) {
      type = "data";
    } else if (store.hasCollection(collection)) {
      const { default: imageAssetMap } = await import('../chunks/content-assets_DleWbedO.mjs');
      const result = [];
      for (const rawEntry of store.values(collection)) {
        const data = updateImageReferencesInData(rawEntry.data, rawEntry.filePath, imageAssetMap);
        let entry = {
          ...rawEntry,
          data,
          collection
        };
        if (entry.legacyId) {
          entry = emulateLegacyEntry(entry);
        }
        if (hasFilter && !filter(entry)) {
          continue;
        }
        result.push(entry);
      }
      return result;
    } else {
      console.warn(
        `The collection ${JSON.stringify(
          collection
        )} does not exist or is empty. Please check your content config file for errors.`
      );
      return [];
    }
    const lazyImports = Object.values(
      type === "content" ? contentCollectionToEntryMap[collection] : dataCollectionToEntryMap[collection]
    );
    let entries = [];
    if (!Object.assign(__vite_import_meta_env__, { _: process.env._ })?.DEV && cacheEntriesByCollection.has(collection)) {
      entries = cacheEntriesByCollection.get(collection);
    } else {
      const limit = pLimit(10);
      entries = await Promise.all(
        lazyImports.map(
          (lazyImport) => limit(async () => {
            const entry = await lazyImport();
            return type === "content" ? {
              id: entry.id,
              slug: entry.slug,
              body: entry.body,
              collection: entry.collection,
              data: entry.data,
              async render() {
                return render({
                  collection: entry.collection,
                  id: entry.id,
                  renderEntryImport: await getRenderEntryImport(collection, entry.slug)
                });
              }
            } : {
              id: entry.id,
              collection: entry.collection,
              data: entry.data
            };
          })
        )
      );
      cacheEntriesByCollection.set(collection, entries);
    }
    if (hasFilter) {
      return entries.filter(filter);
    } else {
      return entries.slice();
    }
  };
}
function emulateLegacyEntry({ legacyId, ...entry }) {
  const legacyEntry = {
    ...entry,
    id: legacyId,
    slug: entry.id
  };
  return {
    ...legacyEntry,
    // Define separately so the render function isn't included in the object passed to `renderEntry()`
    render: () => renderEntry(legacyEntry)
  };
}
const CONTENT_LAYER_IMAGE_REGEX = /__ASTRO_IMAGE_="([^"]+)"/g;
async function updateImageReferencesInBody(html, fileName) {
  const { default: imageAssetMap } = await import('../chunks/content-assets_DleWbedO.mjs');
  const imageObjects = /* @__PURE__ */ new Map();
  const { getImage } = await import('../chunks/_astro_assets_B3Km5Bfu.mjs').then(n => n._);
  for (const [_full, imagePath] of html.matchAll(CONTENT_LAYER_IMAGE_REGEX)) {
    try {
      const decodedImagePath = JSON.parse(imagePath.replaceAll("&#x22;", '"'));
      let image;
      if (URL.canParse(decodedImagePath.src)) {
        image = await getImage(decodedImagePath);
      } else {
        const id = imageSrcToImportId(decodedImagePath.src, fileName);
        const imported = imageAssetMap.get(id);
        if (!id || imageObjects.has(id) || !imported) {
          continue;
        }
        image = await getImage({ ...decodedImagePath, src: imported });
      }
      imageObjects.set(imagePath, image);
    } catch {
      throw new Error(`Failed to parse image reference: ${imagePath}`);
    }
  }
  return html.replaceAll(CONTENT_LAYER_IMAGE_REGEX, (full, imagePath) => {
    const image = imageObjects.get(imagePath);
    if (!image) {
      return full;
    }
    const { index, ...attributes } = image.attributes;
    return Object.entries({
      ...attributes,
      src: image.src,
      srcset: image.srcSet.attribute,
      // This attribute is used by the toolbar audit
      ...Object.assign(__vite_import_meta_env__, { _: process.env._ }).DEV ? { "data-image-component": "true" } : {}
    }).map(([key, value]) => value ? `${key}="${escape(value)}"` : "").join(" ");
  });
}
function updateImageReferencesInData(data, fileName, imageAssetMap) {
  return new Traverse(data).map(function(ctx, val) {
    if (typeof val === "string" && val.startsWith(IMAGE_IMPORT_PREFIX)) {
      const src = val.replace(IMAGE_IMPORT_PREFIX, "");
      const id = imageSrcToImportId(src, fileName);
      if (!id) {
        ctx.update(src);
        return;
      }
      const imported = imageAssetMap?.get(id);
      if (imported) {
        ctx.update(imported);
      } else {
        ctx.update(src);
      }
    }
  });
}
async function renderEntry(entry) {
  if (!entry) {
    throw new AstroError(RenderUndefinedEntryError);
  }
  if ("render" in entry && !("legacyId" in entry)) {
    return entry.render();
  }
  if (entry.deferredRender) {
    try {
      const { default: contentModules } = await import('../chunks/content-modules_Dz-S_Wwv.mjs');
      const renderEntryImport = contentModules.get(entry.filePath);
      return render({
        collection: "",
        id: entry.id,
        renderEntryImport
      });
    } catch (e) {
      console.error(e);
    }
  }
  const html = entry?.rendered?.metadata?.imagePaths?.length && entry.filePath ? await updateImageReferencesInBody(entry.rendered.html, entry.filePath) : entry?.rendered?.html;
  const Content = createComponent(() => renderTemplate`${unescapeHTML(html)}`);
  return {
    Content,
    headings: entry?.rendered?.metadata?.headings ?? [],
    remarkPluginFrontmatter: entry?.rendered?.metadata?.frontmatter ?? {}
  };
}
async function render({
  collection,
  id,
  renderEntryImport
}) {
  const UnexpectedRenderError = new AstroError({
    ...UnknownContentCollectionError,
    message: `Unexpected error while rendering ${String(collection)} → ${String(id)}.`
  });
  if (typeof renderEntryImport !== "function") throw UnexpectedRenderError;
  const baseMod = await renderEntryImport();
  if (baseMod == null || typeof baseMod !== "object") throw UnexpectedRenderError;
  const { default: defaultMod } = baseMod;
  if (isPropagatedAssetsModule(defaultMod)) {
    const { collectedStyles, collectedLinks, collectedScripts, getMod } = defaultMod;
    if (typeof getMod !== "function") throw UnexpectedRenderError;
    const propagationMod = await getMod();
    if (propagationMod == null || typeof propagationMod !== "object") throw UnexpectedRenderError;
    const Content = createComponent({
      factory(result, baseProps, slots) {
        let styles = "", links = "", scripts = "";
        if (Array.isArray(collectedStyles)) {
          styles = collectedStyles.map((style) => {
            return renderUniqueStylesheet(result, {
              type: "inline",
              content: style
            });
          }).join("");
        }
        if (Array.isArray(collectedLinks)) {
          links = collectedLinks.map((link) => {
            return renderUniqueStylesheet(result, {
              type: "external",
              src: prependForwardSlash(link)
            });
          }).join("");
        }
        if (Array.isArray(collectedScripts)) {
          scripts = collectedScripts.map((script) => renderScriptElement(script)).join("");
        }
        let props = baseProps;
        if (id.endsWith("mdx")) {
          props = {
            components: propagationMod.components ?? {},
            ...baseProps
          };
        }
        return createHeadAndContent(
          unescapeHTML(styles + links + scripts),
          renderTemplate`${renderComponent(
            result,
            "Content",
            propagationMod.Content,
            props,
            slots
          )}`
        );
      },
      propagation: "self"
    });
    return {
      Content,
      headings: propagationMod.getHeadings?.() ?? [],
      remarkPluginFrontmatter: propagationMod.frontmatter ?? {}
    };
  } else if (baseMod.Content && typeof baseMod.Content === "function") {
    return {
      Content: baseMod.Content,
      headings: baseMod.getHeadings?.() ?? [],
      remarkPluginFrontmatter: baseMod.frontmatter ?? {}
    };
  } else {
    throw UnexpectedRenderError;
  }
}
function isPropagatedAssetsModule(module) {
  return typeof module === "object" && module != null && "__astroPropagation" in module;
}

// astro-head-inject

const liveCollections = {};

const contentDir = '/src/content/';

const contentEntryGlob = "";
const contentCollectionToEntryMap = createCollectionToGlobResultMap({
	globResult: contentEntryGlob,
	contentDir,
});

const dataEntryGlob = "";
const dataCollectionToEntryMap = createCollectionToGlobResultMap({
	globResult: dataEntryGlob,
	contentDir,
});
createCollectionToGlobResultMap({
	globResult: { ...contentEntryGlob, ...dataEntryGlob },
	contentDir,
});

let lookupMap = {};
lookupMap = {};

new Set(Object.keys(lookupMap));

function createGlobLookup(glob) {
	return async (collection, lookupId) => {
		const filePath = lookupMap[collection]?.entries[lookupId];

		if (!filePath) return undefined;
		return glob[collection][filePath];
	};
}

const renderEntryGlob = "";
const collectionToRenderEntryMap = createCollectionToGlobResultMap({
	globResult: renderEntryGlob,
	contentDir,
});

const cacheEntriesByCollection = new Map();
const getCollection = createGetCollection({
	contentCollectionToEntryMap,
	dataCollectionToEntryMap,
	getRenderEntryImport: createGlobLookup(collectionToRenderEntryMap),
	cacheEntriesByCollection,
	liveCollections,
});

const $$Skills = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="box skills" data-astro-cid-ab4ihpzs> <div class="stack gap-2 lg:gap-4" data-astro-cid-ab4ihpzs> ${renderComponent($$result, "Icon", $$Icon, { "icon": "camera", "color": "var(--accent-regular)", "size": "2.5rem", "gradient": true, "data-astro-cid-ab4ihpzs": true })} <h2 data-astro-cid-ab4ihpzs>Photography</h2> <p data-astro-cid-ab4ihpzs>브랜드 중심의 콘텐츠 제작<br data-astro-cid-ab4ihpzs>
광고 및 프로모션 촬영 제작<br data-astro-cid-ab4ihpzs>
다양한 브랜드 제작 경험</p> </div> <div class="stack gap-2 lg:gap-4" data-astro-cid-ab4ihpzs> ${renderComponent($$result, "Icon", $$Icon, { "icon": "video", "color": "var(--accent-regular)", "size": "2.5rem", "gradient": true, "data-astro-cid-ab4ihpzs": true })} <h2 data-astro-cid-ab4ihpzs>Videography</h2> <p data-astro-cid-ab4ihpzs>시네마 카메라 기반 고화질 촬영<br data-astro-cid-ab4ihpzs>
컬러그레이딩 및 사운드 연출 대응<br data-astro-cid-ab4ihpzs>
단독 세트 구성 및 세팅 지원</p> </div> <div class="stack gap-2 lg:gap-4" data-astro-cid-ab4ihpzs> ${renderComponent($$result, "Icon", $$Icon, { "icon": "building", "color": "var(--accent-regular)", "size": "2.5rem", "gradient": true, "data-astro-cid-ab4ihpzs": true })} <h2 data-astro-cid-ab4ihpzs>Studio Space</h2> <p data-astro-cid-ab4ihpzs>성수동 140평 규모 독립형 스튜디오<br data-astro-cid-ab4ihpzs>
통합형 촬영·편집·연출 공간<br data-astro-cid-ab4ihpzs>
전문 인력과 장비 상시 운영</p> </div> <div class="stack gap-2 lg:gap-4" data-astro-cid-ab4ihpzs> ${renderComponent($$result, "Icon", $$Icon, { "icon": "creative", "color": "var(--accent-regular)", "size": "2.5rem", "gradient": true, "data-astro-cid-ab4ihpzs": true })} <h2 data-astro-cid-ab4ihpzs>Creative Edge</h2> <p data-astro-cid-ab4ihpzs>1000건 이상 누적 프로젝트 경험<br data-astro-cid-ab4ihpzs>
기획부터 후반까지 원스톱 제작<br data-astro-cid-ab4ihpzs>
업종 맞춤 콘텐츠 연출 노하우</p> </div> </section> `;
}, "/portfolio/zapping-zenith/src/components/Skills.astro", void 0);

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  (await getCollection("work")).sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf()).slice(0, 8);
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout2, { "data-astro-cid-j7pv25f6": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="stack gap-20 lg:gap-48 items-center justify-center text-center" style="text-align: center; align-items: center; justify-content: center;" data-astro-cid-j7pv25f6> <div class="hero-video-wrapper" data-astro-cid-j7pv25f6> <video autoplay muted loop playsinline width="480" height="620" data-astro-cid-j7pv25f6> <source src="/assets/hero.mp4" type="video/mp4" data-astro-cid-j7pv25f6>
Your browser does not support the video tag.
</video> </div> <div class="wrapper stack gap-8 lg:gap-20" data-astro-cid-j7pv25f6> <header class="hero" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "Hero", $$Hero, { "title": "PEWPEW STUDIO", "align": "center", "class": "centered-hero", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result3) => renderTemplate` <div data-astro-cid-j7pv25f6> <p style="margin-bottom: 1em;" data-astro-cid-j7pv25f6><strong data-astro-cid-j7pv25f6>사진부터 영상까지, 브랜드 콘텐츠를 완성하는 스튜디오</strong></p> <p style="font-size: 0.65em; margin-bottom: 0em; margin-top: 0.4em;" data-astro-cid-j7pv25f6>대한민국 서울 성동구 광나루로 204 6층</p> <p style="font-size: 0.55em; opacity: 0.6; margin-top: 0.2em;" data-astro-cid-j7pv25f6>6F 204, Gwangnaru-ro, Seongdong-gu, Seoul, South Korea</p> </div> <div class="roles" data-astro-cid-j7pv25f6> <a href="/work" class="back-button home-button theme-aware" data-astro-cid-j7pv25f6>Photography</a> <a href="/video" class="back-button home-button theme-aware" data-astro-cid-j7pv25f6>Videography</a> <a href="/pewpew" class="back-button home-button theme-aware" data-astro-cid-j7pv25f6>Creative</a> </div> ` })} </header> ${renderComponent($$result2, "Skills", $$Skills, { "data-astro-cid-j7pv25f6": true })} </div> <main class="wrapper stack gap-20 lg:gap-48" data-astro-cid-j7pv25f6> <section class="section with-background with-cta photography-section" data-astro-cid-j7pv25f6> <header class="section-header stack gap-2 lg:gap-4" data-astro-cid-j7pv25f6> <h3 data-astro-cid-j7pv25f6>Photography</h3> <p data-astro-cid-j7pv25f6>다양한 감각과 무드를 담다.<br data-astro-cid-j7pv25f6>브랜드 중심의 포토그래피를 제작하세요.</p> </header> <div class="cta photography-cta" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "CallToAction", $$CallToAction, { "href": "/work/", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result3) => renderTemplate` <strong data-astro-cid-j7pv25f6>Photo Portfolio</strong> ${renderComponent($$result3, "Icon", $$Icon, { "icon": "arrow-right", "size": "1em", "data-astro-cid-j7pv25f6": true })} ` })} </div> <div class="gallery" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "Grid", $$Grid, { "variant": "offset", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result3) => renderTemplate` <li style="position: relative;" data-astro-cid-j7pv25f6> <a href="/work/product" data-astro-cid-j7pv25f6> <img src="/assets/photogallery/productgallery/image001.jpeg" alt="Product" style="width:100%; height:auto; aspect-ratio:4/3; border-radius:1.5rem; object-fit:cover;" data-astro-cid-j7pv25f6> <div class="thumbnail-overlay" data-astro-cid-j7pv25f6></div> <div class="portfolio-preview-hover-label" data-astro-cid-j7pv25f6>Product</div> </a> </li> <li style="position: relative;" data-astro-cid-j7pv25f6> <a href="/work/model" data-astro-cid-j7pv25f6> <img src="/assets/photogallery/modelgallery/image001.jpeg" alt="Model" style="width:100%; height:auto; aspect-ratio:4/3; border-radius:1.5rem; object-fit:cover;" data-astro-cid-j7pv25f6> <div class="thumbnail-overlay" data-astro-cid-j7pv25f6></div> <div class="portfolio-preview-hover-label" data-astro-cid-j7pv25f6>Model</div> </a> </li> <li style="position: relative;" data-astro-cid-j7pv25f6> <a href="/work/food" data-astro-cid-j7pv25f6> <img src="/assets/photogallery/foodgallery/image001.jpeg" alt="Food" style="width:100%; height:auto; aspect-ratio:4/3; border-radius:1.5rem; object-fit:cover;" data-astro-cid-j7pv25f6> <div class="thumbnail-overlay" data-astro-cid-j7pv25f6></div> <div class="portfolio-preview-hover-label" data-astro-cid-j7pv25f6>Food</div> </a> </li> <li style="position: relative;" data-astro-cid-j7pv25f6> <a href="/work/living" data-astro-cid-j7pv25f6> <img src="/assets/photogallery/livinggallery/image001.jpeg" alt="Living" style="width:100%; height:auto; aspect-ratio:4/3; border-radius:1.5rem; object-fit:cover;" data-astro-cid-j7pv25f6> <div class="thumbnail-overlay" data-astro-cid-j7pv25f6></div> <div class="portfolio-preview-hover-label" data-astro-cid-j7pv25f6>Living</div> </a> </li> ` })} </div> </section> <section class="section with-background with-cta bg-variant" data-astro-cid-j7pv25f6> <header class="section-header stack gap-2 lg:gap-4" data-astro-cid-j7pv25f6> <h3 data-astro-cid-j7pv25f6>Videography</h3> <p data-astro-cid-j7pv25f6>
기획부터 촬영, 제작까지 - 숏품부터 TVC 광고까지<br data-astro-cid-j7pv25f6>
전문 시네마 장비로 브랜드만의 영상을 제작해보세요.
</p> </header> <div class="cta" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "CallToAction", $$CallToAction, { "href": "/video", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result3) => renderTemplate` <strong data-astro-cid-j7pv25f6>Video Portfolio</strong> ${renderComponent($$result3, "Icon", $$Icon, { "icon": "arrow-right", "size": "1em", "data-astro-cid-j7pv25f6": true })} ` })} </div> <div class="gallery" data-astro-cid-j7pv25f6> <div class="video-gallery" data-astro-cid-j7pv25f6> <!-- Wide (2x3) --> <div class="video-wide-grid" data-astro-cid-j7pv25f6> <div class="video-cell wide" data-astro-cid-j7pv25f6> <iframe width="100%" height="100%" src="https://www.youtube.com/embed/-l93OD1wRHU" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border-radius: 1.2rem;" data-astro-cid-j7pv25f6></iframe> </div> <div class="video-cell wide" data-astro-cid-j7pv25f6> <iframe width="100%" height="100%" src="" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border-radius: 1.2rem;" data-astro-cid-j7pv25f6></iframe> </div> <div class="video-cell wide" data-astro-cid-j7pv25f6> <iframe width="100%" height="100%" src="" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border-radius: 1.2rem;" data-astro-cid-j7pv25f6></iframe> </div> <div class="video-cell wide" data-astro-cid-j7pv25f6> <iframe width="100%" height="100%" src="" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border-radius: 1.2rem;" data-astro-cid-j7pv25f6></iframe> </div> <div class="video-cell wide" data-astro-cid-j7pv25f6> <iframe width="100%" height="100%" src="" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border-radius: 1.2rem;" data-astro-cid-j7pv25f6></iframe> </div> <div class="video-cell wide" data-astro-cid-j7pv25f6> <iframe width="100%" height="100%" src="" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border-radius: 1.2rem;" data-astro-cid-j7pv25f6></iframe> </div> </div> <!-- Shortform (4x2) --> <div class="video-shortform-grid" data-astro-cid-j7pv25f6> <div class="video-cell short" data-astro-cid-j7pv25f6></div> <div class="video-cell short" data-astro-cid-j7pv25f6></div> <div class="video-cell short" data-astro-cid-j7pv25f6></div> <div class="video-cell short" data-astro-cid-j7pv25f6></div> <div class="video-cell short" data-astro-cid-j7pv25f6></div> <div class="video-cell short" data-astro-cid-j7pv25f6></div> <div class="video-cell short" data-astro-cid-j7pv25f6></div> <div class="video-cell short" data-astro-cid-j7pv25f6></div> </div> </div> </div> </section> </main> <div style="display:block; text-align:initial;" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-j7pv25f6": true })} </div> </div> ` })}`;
}, "/portfolio/zapping-zenith/src/pages/index.astro", void 0);

const $$file = "/portfolio/zapping-zenith/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
