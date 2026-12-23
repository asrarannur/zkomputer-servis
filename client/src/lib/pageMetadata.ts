export type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

const SITE_URL = "https://zkomputer.web.id";
const DEFAULT_IMAGE = `${SITE_URL}/assets/hero-share-v2.jpg`;

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  element.content = content;
}

export function setPageMetadata({ title, description, path }: PageMetadata) {
  const url = new URL(path, SITE_URL).toString();
  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", DEFAULT_IMAGE);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", DEFAULT_IMAGE);

  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!canonical) {
    canonical = document.createElement("link");
    document.head.append(canonical);
  }
  canonical.href = url;
}
