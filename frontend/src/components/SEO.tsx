import { useEffect } from 'react';

const SITE_URL = 'https://nexlance-app.vercel.app';
const DEFAULT_IMAGE = `${SITE_URL}/image/Modern%20Developer%20Workspace.png`;

export interface SEOProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string[];
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function setLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.appendChild(element);
  }
  element.href = href;
}

export default function SEO({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = 'website',
  keywords = [],
  structuredData,
  noIndex = false,
}: SEOProps) {
  useEffect(() => {
    const canonical = new URL(path, SITE_URL).toString();
    const absoluteImage = new URL(image, SITE_URL).toString();
    const fullTitle = title.includes('Nexlance') ? title : `${title} | Nexlance`;

    document.title = fullTitle;
    document.documentElement.lang = 'en';
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('name', 'googlebot', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('name', 'keywords', keywords.join(', '));
    setMeta('name', 'author', 'Nexlance');
    setMeta('name', 'theme-color', '#0a1528');

    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', 'Nexlance');
    setMeta('property', 'og:locale', 'en_US');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', absoluteImage);
    setMeta('property', 'og:image:alt', 'Nexlance software engineering and digital product development');
    setMeta('property', 'og:image:width', '1600');
    setMeta('property', 'og:image:height', '900');

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', absoluteImage);

    setLink('canonical', canonical);

    let script = document.head.querySelector<HTMLScriptElement>('#nexlance-structured-data');
    if (!script) {
      script = document.createElement('script');
      script.id = 'nexlance-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const organization = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Nexlance',
      url: SITE_URL,
      logo: DEFAULT_IMAGE,
      description: 'Nexlance designs and builds websites, software, mobile applications and AI-powered digital solutions.',
      email: 'hello@nexlance.com',
      knowsAbout: [
        'Web development',
        'Mobile application development',
        'Software engineering',
        'UI/UX design',
        'Backend development and APIs',
        'Artificial intelligence',
        'Software maintenance',
      ],
    };

    const website = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Nexlance',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    };

    const graph = [
      organization,
      website,
      ...(structuredData ? (Array.isArray(structuredData) ? structuredData : [structuredData]) : []),
    ];
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph.map(({ '@context': _context, ...item }) => item) });

    return () => {
      // Metadata is intentionally retained between route transitions to avoid
      // briefly exposing empty tags while the next page mounts.
    };
  }, [title, description, path, image, type, keywords, structuredData, noIndex]);

  return null;
}
