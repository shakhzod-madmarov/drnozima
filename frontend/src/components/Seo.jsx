import { useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import {
  LANGS,
  DEFAULT_LANG,
  localizePath,
  stripLangPrefix,
} from "../utils/language";
import { getPageSeo, getPageKeywords, SITE_ORIGIN } from "../constants/seo";
import { PrerenderContext, SEO_MARKER_TYPE } from "../context/SeoCollector";

/** Absolute URL for a canonical (Uzbek) path in a given language. */
const withTrailingSlash = (path) => (path.endsWith("/") ? path : path + "/");

const urlFor = (path, lang) =>
  SITE_ORIGIN + withTrailingSlash(localizePath(path, lang));

const ROBOTS_INDEXABLE = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const GOOGLEBOT_INDEXABLE = "index, follow, max-image-preview:large";
const ROBOTS_NOINDEX = "noindex, follow";

/**
 * Dynamic SEO & Semantic Head Manager for Single Page Application
 * Injects canonical, title, description, keywords, OpenGraph, Twitter, and custom JSON-LD schemas
 */
const Seo = ({
  page,
  path,
  title,
  description,
  keywords,
  canonical,
  ogImage = `${SITE_ORIGIN}/dr_nozima_og.jpg`,
  schemaJson,
  noindex = false,
}) => {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  const effectivePath = path || (noindex ? null : stripLangPrefix(pathname));
  const copy = page ? getPageSeo(page, lang) : null;
  const resolvedTitle = title || copy?.title;
  const resolvedDescription = description || copy?.description;
  const resolvedKeywords = keywords || getPageKeywords(page, lang);
  const resolvedCanonical = canonical || (effectivePath ? urlFor(effectivePath, lang) : undefined);

  const alternates = effectivePath
    ? LANGS.map((code) => ({ hreflang: code, href: urlFor(effectivePath, code) }))
        .concat([{ hreflang: "x-default", href: urlFor(effectivePath, DEFAULT_LANG) }])
    : null;

  const schemaKey = schemaJson ? JSON.stringify(schemaJson) : null;

  const isPrerender = useContext(PrerenderContext);

  useEffect(() => {
    document.documentElement.lang = lang;

    // 1. Title & Dublin Core Title
    if (resolvedTitle) {
      document.title = resolvedTitle;
      const titleMeta = document.querySelector('meta[name="title"]');
      if (titleMeta) titleMeta.setAttribute("content", resolvedTitle);
      const dcTitle = document.querySelector('meta[name="DC.title"]');
      if (dcTitle) dcTitle.setAttribute("content", resolvedTitle);
    }

    // 2. Meta description
    if (resolvedDescription) {
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute("content", resolvedDescription);
      }
      const dcDesc = document.querySelector('meta[name="DC.description"]');
      if (dcDesc) {
        dcDesc.setAttribute("content", resolvedDescription);
      }
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute("content", resolvedDescription);
      }
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) {
        twDesc.setAttribute("content", resolvedDescription);
      }
    }

    // 3. Meta keywords
    if (resolvedKeywords) {
      const kwMeta = document.querySelector('meta[name="keywords"]');
      if (kwMeta) {
        kwMeta.setAttribute("content", resolvedKeywords);
      }
    }

    // 4. Canonical
    if (resolvedCanonical) {
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        canonicalLink.setAttribute("href", resolvedCanonical);
      }
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) {
        ogUrl.setAttribute("content", resolvedCanonical);
      }
    }

    // 5. OpenGraph & Twitter Title
    if (resolvedTitle) {
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute("content", resolvedTitle);
      }
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) {
        twTitle.setAttribute("content", resolvedTitle);
      }
    }

    // 6. Custom JSON-LD schema injection for specific specialty / sub-page.
    document
      .querySelectorAll('script[data-prerendered="true"]')
      .forEach((node) => node.remove());

    const coreSchema = document.getElementById("core-schema");
    if (coreSchema) {
      coreSchema.remove();
    }

    let scriptTag = null;
    if (schemaKey) {
      scriptTag = document.createElement("script");
      scriptTag.type = "application/ld+json";
      scriptTag.id = "dynamic-page-schema";
      scriptTag.innerHTML = schemaKey;
      document.head.appendChild(scriptTag);
    }

    // 7. Robots (Google & Yandex)
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const googlebotMeta = document.querySelector('meta[name="googlebot"]');
    const yandexMeta = document.querySelector('meta[name="yandex"]');
    if (robotsMeta) {
      robotsMeta.setAttribute("content", noindex ? ROBOTS_NOINDEX : ROBOTS_INDEXABLE);
    }
    if (googlebotMeta) {
      googlebotMeta.setAttribute("content", noindex ? ROBOTS_NOINDEX : GOOGLEBOT_INDEXABLE);
    }
    if (yandexMeta) {
      yandexMeta.setAttribute("content", noindex ? ROBOTS_NOINDEX : "index, follow");
    }

    return () => {
      if (scriptTag && scriptTag.parentNode) {
        scriptTag.parentNode.removeChild(scriptTag);
      }
    };
  }, [resolvedTitle, resolvedDescription, resolvedKeywords, resolvedCanonical, schemaKey, lang, noindex]);

  if (isPrerender) {
    const payload = JSON.stringify({
      title: resolvedTitle,
      description: resolvedDescription,
      keywords: resolvedKeywords,
      canonical: resolvedCanonical,
      alternates,
      ogImage,
      schemaJson: schemaKey,
      noindex,
      lang,
    }).split("<").join(String.raw`\u003c`);
    return <script type={SEO_MARKER_TYPE} dangerouslySetInnerHTML={{ __html: payload }} />;
  }

  return null;
};

export default Seo;
