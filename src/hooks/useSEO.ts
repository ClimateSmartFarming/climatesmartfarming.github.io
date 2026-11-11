// src/hooks/useSEO.ts
// Sets the document title and SEO/social meta tags for the current page.
// React-19-safe: no external library, just DOM updates on mount/change.
import { useEffect } from 'react';

interface SEOOptions {
  title?: string;
  description?: string;
  image?: string;
  /** Path only, e.g. "/tools/gdd-calculator". Combined with the site origin. */
  path?: string;
  type?: string; // "website" | "article"
}

const SITE_NAME = 'Cornell Climate Smart Farming';
const SITE_ORIGIN = 'https://climatesmartfarming.org';
const DEFAULT_DESCRIPTION =
  'Cornell Climate Smart Farming provides free, research-based tools and resources to help Northeast farmers adapt to a changing climate and build farm resilience.';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/csf-logo.png`;

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSEO({ title, description, image, path, type = 'website' }: SEOOptions) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    const desc = description || DEFAULT_DESCRIPTION;
    const img = image || DEFAULT_IMAGE;
    const url = path ? `${SITE_ORIGIN}${path}` : SITE_ORIGIN;

    document.title = fullTitle;
    setMeta('name', 'description', desc);

    // Open Graph (Facebook, LinkedIn, etc.)
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:image', img);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', SITE_NAME);

    // Twitter card
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', img);

    setCanonical(url);
  }, [title, description, image, path, type]);
}
