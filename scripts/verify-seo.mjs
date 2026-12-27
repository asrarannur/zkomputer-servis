import { access, readFile } from "node:fs/promises";

const OG_IMAGE = "https://zkomputer.web.id/assets/og-workshop-v3.jpg";

const pages = [
  {
    file: "client/index.html",
    url: "https://zkomputer.web.id/",
    requireStaticH1: false,
  },
  {
    file: "client/servis-laptop-makassar/index.html",
    url: "https://zkomputer.web.id/servis-laptop-makassar/",
    requireStaticH1: true,
  },
  {
    file: "client/panduan-servis-laptop/index.html",
    url: "https://zkomputer.web.id/panduan-servis-laptop/",
    requireStaticH1: true,
  },
  {
    file: "client/kontak/index.html",
    url: "https://zkomputer.web.id/kontak/",
    requireStaticH1: true,
  },
];

for (const page of pages) {
  const html = await readFile(page.file, "utf8");
  const title = html.match(/<title>(.*?)<\/title>/is)?.[1]?.trim();
  const description = html.match(
    /<meta\s+name="description"\s+content="([^"]+)"/is
  )?.[1];
  const canonical = html.match(
    /<link\s+rel="canonical"\s+href="([^"]+)"/is
  )?.[1];
  if (!title) throw new Error(`${page.file}: missing page title`);
  if (!description) throw new Error(`${page.file}: missing meta description`);
  if (canonical !== page.url) {
    throw new Error(
      `${page.file}: expected canonical ${page.url}, got ${canonical}`
    );
  }
  for (const tag of [
    'property="og:title"',
    'property="og:description"',
    'property="og:url"',
    'name="twitter:title"',
    'name="twitter:description"',
  ]) {
    if (!html.includes(tag)) throw new Error(`${page.file}: missing ${tag}`);
  }
  if (
    page.requireStaticH1 &&
    (html.match(/<h1(?:\s|>)/gi) ?? []).length !== 1
  ) {
    throw new Error(`${page.file}: expected exactly one H1`);
  }

  const jsonLd = [
    ...html.matchAll(
      /<script\s+type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/gi
    ),
  ];
  for (const [, contents] of jsonLd) JSON.parse(contents);
  if (!html.includes(`property="og:image" content="${OG_IMAGE}"`)) {
    throw new Error(`${page.file}: og:image should point to ${OG_IMAGE}`);
  }
  if (!html.includes(`name="twitter:image" content="${OG_IMAGE}"`)) {
    throw new Error(`${page.file}: twitter:image should point to ${OG_IMAGE}`);
  }
  if (html.includes("fonts.googleapis.com")) {
    throw new Error(
      `${page.file}: external Google Fonts link should be removed`
    );
  }
  if (page.file !== "client/index.html") {
    if (
      !html.includes('class="skip-link"') ||
      !html.includes('id="main-content"') ||
      !html.includes('tabindex="-1"')
    ) {
      throw new Error(
        `${page.file}: missing skip link or focusable main content target`
      );
    }
    if (!html.includes("-720.webp 720w")) {
      throw new Error(
        `${page.file}: hero image is missing the 720w srcset candidate`
      );
    }
  }
  console.log(
    `OK ${page.url} — title, description, canonical, JSON-LD (${jsonLd.length})`
  );
}

const homeHtml = await readFile("client/index.html", "utf8");
if (homeHtml.includes("hero-workbench")) {
  throw new Error("client/index.html: stale hero preload still present");
}
for (const candidate of [
  "/assets/maps-owner-memory-test-480.webp 480w",
  "/assets/maps-owner-memory-test-720.webp 720w",
  "/assets/maps-owner-memory-test.webp 1000w",
]) {
  if (!homeHtml.includes(candidate)) {
    throw new Error(`client/index.html: preload is missing ${candidate}`);
  }
}
if (!homeHtml.includes('href="/fonts/space-grotesk-latin-var.woff2"')) {
  throw new Error("client/index.html: missing font preload");
}

const home = await readFile("client/src/pages/Home.tsx", "utf8");
if ((home.match(/<h1(?:\s|>)/gi) ?? []).length !== 1) {
  throw new Error("Home.tsx: expected exactly one H1");
}
for (const token of [
  'className="skip-link"',
  'id="main-content"',
  "tabIndex={-1}",
  "-720.webp",
  'href="/kontak/"',
  "maps-owner-memory-test-720.webp",
]) {
  if (!home.includes(token)) {
    throw new Error(`Home.tsx: missing expected token ${token}`);
  }
}

const contact = await readFile("client/src/pages/Contact.tsx", "utf8");
if (
  !contact.includes('className="skip-link"') ||
  !contact.includes('id="main-content"') ||
  !contact.includes("tabIndex={-1}")
) {
  throw new Error(
    "Contact.tsx: missing skip link or focusable main content target"
  );
}

const assetRefs = new Set();
for (const file of [
  ...pages.map(({ file }) => file),
  "client/public/404.html",
  "client/src/index.css",
  "client/src/pages/Home.tsx",
  "client/src/pages/Contact.tsx",
]) {
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(/\/(?:assets|fonts)\/[A-Za-z0-9._-]+/g)) {
    assetRefs.add(match[0]);
  }
}
for (const ref of assetRefs) {
  try {
    await access(`client/public${ref}`);
  } catch {
    throw new Error(`Missing public asset referenced by site code: ${ref}`);
  }
}
console.log(`OK local asset and font references — ${assetRefs.size} files`);

const manifest = JSON.parse(
  await readFile("client/public/manifest.webmanifest", "utf8")
);
if (!Array.isArray(manifest.icons) || manifest.icons.length < 2) {
  throw new Error("manifest.webmanifest: expected at least two icons");
}
for (const icon of manifest.icons) {
  try {
    await access(`client/public${icon.src}`);
  } catch {
    throw new Error(`manifest.webmanifest: missing icon ${icon.src}`);
  }
}
for (const { file } of pages) {
  const html = await readFile(file, "utf8");
  if (
    !html.includes('rel="manifest"') ||
    !html.includes('rel="apple-touch-icon"')
  ) {
    throw new Error(`${file}: missing manifest or apple-touch-icon link`);
  }
}
console.log("OK web manifest and device icons");

const sitemap = await readFile("client/public/sitemap.xml", "utf8");
const sitemapUrls = new Set(
  [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(([, url]) => url)
);
for (const page of [...pages.map(({ url }) => url)]) {
  if (!sitemapUrls.has(page)) throw new Error(`Sitemap is missing ${page}`);
}
const sitemapDates = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/gi)].map(
  ([, date]) => date
);
if (
  sitemapDates.length !== sitemapUrls.size ||
  sitemapDates.some(date => date < "2026-12-28")
) {
  throw new Error("Sitemap lastmod should be updated to 2026-12-28 or later");
}

const robots = await readFile("client/public/robots.txt", "utf8");
if (!robots.includes("Sitemap: https://zkomputer.web.id/sitemap.xml")) {
  throw new Error("robots.txt does not reference the sitemap");
}

const redirects = await readFile("client/public/_redirects", "utf8");
for (const [from, to] of [
  ["/contact", "/kontak/"],
  ["/contact/", "/kontak/"],
  ["/servis-laptop", "/servis-laptop-makassar/"],
  ["/servis-laptop/", "/servis-laptop-makassar/"],
  ["/kontak", "/kontak/"],
  ["/servis-laptop-makassar", "/servis-laptop-makassar/"],
  ["/panduan-servis-laptop", "/panduan-servis-laptop/"],
]) {
  if (!redirects.includes(`${from} ${to} 301`)) {
    throw new Error(`Missing permanent redirect from ${from} to ${to}`);
  }
}

const notFound = await readFile("client/public/404.html", "utf8");
if ((notFound.match(/<h1(?:\s|>)/gi) ?? []).length !== 1) {
  throw new Error("404.html: expected exactly one H1");
}
if (!/name="robots"\s+content="noindex,follow"/i.test(notFound)) {
  throw new Error("404.html: expected noindex,follow");
}
for (const path of ["/", "/servis-laptop-makassar/", "/kontak/"]) {
  if (!notFound.includes(`href="${path}"`)) {
    throw new Error(`404.html: missing recovery link to ${path}`);
  }
}

console.log(
  `OK sitemap, robots.txt, legacy and canonical redirects, and 404 page — ${sitemapUrls.size} URLs`
);
