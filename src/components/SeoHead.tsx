import { useEffect } from 'react';

const PRODUCTION_ORIGIN = 'https://smartkitw.netlify.app';
const DEFAULT_OG_IMAGE = `${PRODUCTION_ORIGIN}/src/assets/images/smartkit_hero_backdrop_1797612402515.jpg`;

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  robots?: string;
  noCanonical?: boolean;
  schemaType?: 'WebApplication' | 'WebPage' | 'CollectionPage' | 'ContactPage' | 'AboutPage';
  schemaName?: string;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  robots = 'index, follow',
  noCanonical = false,
  schemaType = 'WebApplication',
  schemaName,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:site_name', 'SmartKit');
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);

    const canonicalPath =
      path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    const canonicalUrl = `${PRODUCTION_ORIGIN}${canonicalPath}`;

    upsertMeta('property', 'og:url', canonicalUrl);

    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (noCanonical) {
      if (existingCanonical) {
        existingCanonical.remove();
      }
    } else {
      const canonical = existingCanonical ?? document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', canonicalUrl);
      if (!existingCanonical) {
        document.head.appendChild(canonical);
      }
    }

    let script = document.getElementById('smartkit-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'smartkit-jsonld';
      document.head.appendChild(script);
    }

    const structuredData =
      schemaType === 'WebApplication'
        ? {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: schemaName || title.split('–')[0].trim(),
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            url: canonicalUrl,
            description,
            isAccessibleForFree: true,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          }
        : {
            '@context': 'https://schema.org',
            '@type': schemaType,
            name: schemaName || title,
            url: canonicalUrl,
            description,
          };

    script.textContent = JSON.stringify(structuredData);
  }, [title, description, path, robots, noCanonical, schemaType, schemaName]);

  return null;
}
