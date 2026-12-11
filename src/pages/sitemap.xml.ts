import type { APIRoute } from 'astro';
import { siteConfig, absoluteUrl, isTeamMode, getFeatures } from '../lib/config';

export const GET: APIRoute = () => {
  const f = getFeatures();
  const routes = [
    '/',
    '/kl/',
    '/pj/',
    ...(f.showNewLaunches ? ['/new-launches/'] : []),
    ...(f.showListings ? ['/listings/'] : []),
    '/tools/',
    ...(f.showValuationPage ? ['/valuation/'] : []),
    ...(f.showSellingPage ? ['/selling/'] : []),
    '/about/',
    ...(f.showResultsPage ? ['/results/'] : []),
    '/contact/',
    ...(isTeamMode() || siteConfig.showDemoModeBar ? ['/join/'] : []),
  ];

  const lastmod = siteConfig.site.lastUpdated || new Date().toISOString().slice(0, 10);

  const entries = routes.flatMap((route) => {
    const enPath = route;
    const zhPath = route === '/' ? '/zh/' : `/zh${route}`;
    const enAbs = absoluteUrl(enPath);
    const zhAbs = absoluteUrl(zhPath);
    const priority = route === '/' ? '1.0' : route === '/kl/' || route === '/pj/' || route === '/tools/' ? '0.9' : '0.8';

    const buildEntry = (loc: string) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="en-MY" href="${enAbs}" />
    <xhtml:link rel="alternate" hreflang="zh-Hans-MY" href="${zhAbs}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enAbs}" />
    <priority>${priority}</priority>
  </url>`;

    return [buildEntry(enAbs), buildEntry(zhAbs)];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
