import { siteConfig, absoluteUrl, getMode, type Lang } from './config';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface FaqItem {
  q: string;
  a: string;
}

/**
 * Generates an accurate Schema.org JSON-LD @graph for Google Search,
 * Google Gemini, ChatGPT Search, Perplexity, and Claude.
 */
export function buildPageSchema(options: {
  lang: Lang;
  pageTitle: string;
  pageDescription: string;
  canonicalPath: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
}) {
  const { lang, pageTitle, pageDescription, canonicalPath, breadcrumbs = [], faqs = [] } = options;
  const mode = getMode();
  const brand = siteConfig.brand[lang];
  const baseUrl = absoluteUrl(lang === 'zh' ? '/zh/' : '/');
  const pageUrl = absoluteUrl(canonicalPath);

  const sameAs = Object.values(siteConfig.contact.socials).filter(
    (v) => typeof v === 'string' && v.startsWith('http')
  );

  const areaServed = siteConfig.locations.primary.map((loc) => ({
    '@type': 'City',
    name: loc.en.name,
    containedInPlace: {
      '@type': 'Country',
      name: 'Malaysia',
    },
  }));

  const agentEntity: Record<string, unknown> = {
    '@type': 'RealEstateAgent',
    '@id': `${absoluteUrl('/')}#real-estate-agent`,
    name: mode === 'solo' ? `${siteConfig.solo.name} (${siteConfig.solo.renNumber}) — ${brand.name}` : brand.name,
    description: mode === 'solo' ? siteConfig.solo.bio[lang] : siteConfig.team.bio[lang],
    url: baseUrl,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    priceRange: 'RM450,000 - RM5,000,000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: brand.officeAddress,
      addressLocality: 'Petaling Jaya',
      addressRegion: 'Selangor',
      addressCountry: 'MY',
    },
    areaServed,
    availableLanguage: ['English', 'Chinese'],
    sameAs,
  };

  if (mode === 'solo') {
    agentEntity.founder = {
      '@type': 'Person',
      name: siteConfig.solo.name,
      jobTitle: siteConfig.solo.role[lang],
      identifier: siteConfig.solo.renNumber,
    };
  } else {
    agentEntity.member = siteConfig.team.members.map((m) => ({
      '@type': 'Person',
      name: m.name,
      identifier: m.ren,
      description: lang === 'zh' ? m.focusZh : m.focusEn,
    }));
  }

  const graph: Record<string, unknown>[] = [
    agentEntity,
    {
      '@type': 'WebSite',
      '@id': `${absoluteUrl('/')}#website`,
      url: absoluteUrl('/'),
      name: brand.name,
      inLanguage: lang === 'zh' ? 'zh-Hans-MY' : 'en-MY',
      publisher: { '@id': `${absoluteUrl('/')}#real-estate-agent` },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      inLanguage: lang === 'zh' ? 'zh-Hans-MY' : 'en-MY',
      dateModified: siteConfig.site.lastUpdated,
      isPartOf: { '@id': `${absoluteUrl('/')}#website` },
      about: { '@id': `${absoluteUrl('/')}#real-estate-agent` },
    },
  ];

  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    });
  }

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
