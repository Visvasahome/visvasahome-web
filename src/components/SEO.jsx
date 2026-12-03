import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Universal SEO component for Google & Search Engine indexing.
 * Updates document title, meta descriptions, canonical links, OpenGraph,
 * and optional per-page JSON-LD structured data schemas.
 */
export default function SEO({
  title,
  description,
  canonical,
  ogImage,
  keywords,
  schema,
  noindex = false
}) {
  const location = useLocation();

  useEffect(() => {
    const siteTitle = 'Visvasahome';
    const defaultDesc = 'Book background-verified home cleaning, kitchen prep, dusting & mopping, bathroom cleaning, and hourly domestic assistance in Jaipur in 15 minutes.';
    const baseUrl = 'https://www.visvasahome.com';

    // 1. Document Title
    const formattedTitle = title
      ? (title.toLowerCase().includes('visvasa') ? title : `${title} | ${siteTitle}`)
      : `${siteTitle} | On-Demand Home Services & Verified House Help in Jaipur`;
    document.title = formattedTitle;

    // 2. Canonical URL (normalized without trailing slash except root '/')
    const rawCanonicalPath = canonical || location.pathname || '/';
    const fullCanonicalUrl = rawCanonicalPath.startsWith('http')
      ? (rawCanonicalPath.endsWith('.com/') ? rawCanonicalPath : rawCanonicalPath.replace(/\/+$/, ''))
      : (() => {
        const withLeadingSlash = rawCanonicalPath.startsWith('/') ? rawCanonicalPath : `/${rawCanonicalPath}`;
        const normalized = withLeadingSlash.length > 1 ? withLeadingSlash.replace(/\/+$/, '') : '/';
        return `${baseUrl}${normalized}`;
      })();

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullCanonicalUrl);

    for (const lang of ['en-IN', 'x-default']) {
      const altLink = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
      if (altLink) {
        altLink.setAttribute('href', fullCanonicalUrl);
      }
    }

    // 3. Helper to update/create meta tag
    const setMeta = (attrName, attrValue, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const effectiveDesc = description || defaultDesc;
    setMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    setMeta(
      'name',
      'googlebot',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large'
    );
    setMeta('name', 'description', effectiveDesc);
    setMeta('property', 'og:title', formattedTitle);
    setMeta('property', 'og:description', effectiveDesc);
    setMeta('property', 'og:url', fullCanonicalUrl);
    setMeta('name', 'twitter:title', formattedTitle);
    setMeta('name', 'twitter:description', effectiveDesc);

    if (keywords) {
      setMeta('name', 'keywords', keywords);
    }
    if (ogImage) {
      const fullImg = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`;
      setMeta('property', 'og:image', fullImg);
      setMeta('name', 'twitter:image', fullImg);
    }

    // 4. Inject Dynamic JSON-LD Structured Data Schema(s) (if provided)
    const scriptTags = [];
    const schemaList = Array.isArray(schema) ? schema.filter(Boolean) : (schema ? [schema] : []);
    for (const schemaItem of schemaList) {
      const scriptTag = document.createElement('script');
      scriptTag.type = 'application/ld+json';
      scriptTag.setAttribute('data-dynamic-seo-schema', 'true');
      scriptTag.text = JSON.stringify(schemaItem);
      document.head.appendChild(scriptTag);
      scriptTags.push(scriptTag);
    }

    return () => {
      for (const tag of scriptTags) {
        if (tag.parentNode) {
          tag.parentNode.removeChild(tag);
        }
      }
    };
  }, [title, description, canonical, ogImage, keywords, schema, noindex, location.pathname]);

  return null;
}

