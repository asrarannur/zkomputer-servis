import { readFile } from "node:fs/promises";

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
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/is)?.[1];
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/is)?.[1];
  if (!title) throw new Error(`${page.file}: missing page title`);
  if (!description) throw new Error(`${page.file}: missing meta description`);
  if (canonical !== page.url) {
    throw new Error(`${page.file}: expected canonical ${page.url}, got ${canonical}`);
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
  if (page.requireStaticH1 && (html.match(/<h1(?:\s|>)/gi) ?? []).length !== 1) {
    throw new Error(`${page.file}: expected exactly one H1`);
  }

  const jsonLd = [
    ...html.matchAll(
      /<script\s+type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/gi,
    ),
  ];
  for (const [, contents] of jsonLd) JSON.parse(contents);
  console.log(`OK ${page.url} — title, description, canonical, JSON-LD (${jsonLd.length})`);
}

const home = await readFile("client/src/pages/Home.tsx", "utf8");
if ((home.match(/<h1(?:\s|>)/gi) ?? []).length !== 1) {
  throw new Error("Home.tsx: expected exactly one H1");
}

const sitemap = await readFile("client/public/sitemap.xml", "utf8");
const sitemapUrls = new Set(
  [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(([, url]) => url),
);
for (const page of [
  ...pages.map(({ url }) => url),
]) {
  if (!sitemapUrls.has(page)) throw new Error(`Sitemap is missing ${page}`);
}

const robots = await readFile("client/public/robots.txt", "utf8");
if (!robots.includes("Sitemap: https://zkomputer.web.id/sitemap.xml")) {
  throw new Error("robots.txt does not reference the sitemap");
}

const redirects = await readFile("client/public/_redirects", "utf8");
for (const path of [
  "/kontak",
  "/servis-laptop-makassar",
  "/panduan-servis-laptop",
]) {
  if (!redirects.includes(`${path} ${path}/ 301`)) {
    throw new Error(`Missing canonical slash redirect for ${path}`);
  }
}

console.log(`OK sitemap, robots.txt, and canonical redirects — ${sitemapUrls.size} URLs`);
