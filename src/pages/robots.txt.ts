import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/config';

export const GET: APIRoute = () => {
  const sitemapUrl = absoluteUrl('/sitemap.xml');
  const body = `# robots.txt — Search & AI Discovery Friendly
# Allows Googlebot (Google/Gemini), Bingbot (ChatGPT/Copilot), Brave, OAI-SearchBot, Claude-SearchBot & PerplexityBot.

User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
