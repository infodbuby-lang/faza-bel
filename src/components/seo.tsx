import { useEffect } from "react";
import { OG_IMAGE, OG_IMAGE_ALT, canonicalUrl, jsonLd, pageByPath } from "@/lib/seo";

function upsertMeta(name: string, content: string) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let tag = document.querySelector('link[rel="canonical"]');
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", "canonical");
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
}

function upsertJsonLd(data: unknown) {
  let tag = document.querySelector('script[data-seo="jsonld"]');
  if (!tag) {
    tag = document.createElement("script");
    tag.setAttribute("type", "application/ld+json");
    tag.setAttribute("data-seo", "jsonld");
    document.head.appendChild(tag);
  }
  tag.textContent = JSON.stringify(data);
}

export function Seo({ pathname }: { pathname: string }) {
  const page = pageByPath(pathname);

  useEffect(() => {
    document.title = page.title;
    upsertMeta("description", page.description);
    upsertMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    upsertMeta("twitter:card", "summary_large_image");
    upsertMeta("twitter:title", page.title);
    upsertMeta("twitter:description", page.description);
    upsertMeta("twitter:image", OG_IMAGE);
    upsertMeta("twitter:image:alt", OG_IMAGE_ALT);
    upsertCanonical(canonicalUrl(page.path));
    upsertJsonLd(jsonLd(page.path));
    const upsertOg = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    upsertOg("og:type", page.article ? "article" : "website");
    upsertOg("og:title", page.title);
    upsertOg("og:description", page.description);
    upsertOg("og:url", canonicalUrl(page.path));
    upsertOg("og:site_name", "ФАЗА.БЕЛ");
    upsertOg("og:image", OG_IMAGE);
    upsertOg("og:image:width", "1200");
    upsertOg("og:image:height", "630");
    upsertOg("og:image:alt", OG_IMAGE_ALT);
    upsertOg("og:locale", "ru_BY");
  }, [page]);

  return null;
}
