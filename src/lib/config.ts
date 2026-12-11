import rawConfig from '../../site.config.json';

export type Lang = 'en' | 'zh';
export type SiteMode = 'solo' | 'team';
export type StylePreset =
  | 'navy-gold-serif'
  | 'navy-gold-sans'
  | 'emerald-gold-serif'
  | 'charcoal-bronze-sans';

export const siteConfig = rawConfig;

export function getMode(): SiteMode {
  return siteConfig.mode === 'solo' ? 'solo' : 'team';
}

export function isTeamMode(): boolean {
  return getMode() === 'team';
}

export function getFeatures() {
  const f = (siteConfig as Record<string, any>).features || {};
  return {
    showNewLaunches: f.showNewLaunches !== false,
    showListings: f.showListings !== false,
    showSellingPage: f.showSellingPage !== false,
    showValuationPage: f.showValuationPage !== false,
    showResultsPage: f.showResultsPage ?? siteConfig.showResultsPage !== false,
  };
}

export function showResultsPage(): boolean {
  return getFeatures().showResultsPage;
}

export const STYLE_PRESETS: Record<
  StylePreset,
  {
    navy: string;
    royal: string;
    gold: string;
    goldHover: string;
    goldInk: string;
    goldBright: string;
    goldSoft: string;
    goldBorder: string;
    headingFont: 'serif' | 'sans';
  }
> = {
  'navy-gold-serif': {
    navy: '#0C2240',
    royal: '#173A68',
    gold: '#B5882B',
    goldHover: '#9C7320',
    goldInk: '#8E6718',
    goldBright: '#D9B25F',
    goldSoft: '#F9F5EC',
    goldBorder: '#DFC994',
    headingFont: 'serif',
  },
  'navy-gold-sans': {
    navy: '#0C2240',
    royal: '#173A68',
    gold: '#B5882B',
    goldHover: '#9C7320',
    goldInk: '#8E6718',
    goldBright: '#D9B25F',
    goldSoft: '#F9F5EC',
    goldBorder: '#DFC994',
    headingFont: 'sans',
  },
  'emerald-gold-serif': {
    navy: '#0D2E26',
    royal: '#184A3E',
    gold: '#B68A32',
    goldHover: '#9B7323',
    goldInk: '#876216',
    goldBright: '#DFBC6A',
    goldSoft: '#F7F5EE',
    goldBorder: '#DDD0A8',
    headingFont: 'serif',
  },
  'charcoal-bronze-sans': {
    navy: '#181C22',
    royal: '#2E3440',
    gold: '#A8763E',
    goldHover: '#8F6230',
    goldInk: '#845929',
    goldBright: '#D4A56E',
    goldSoft: '#F8F4EF',
    goldBorder: '#DECBB6',
    headingFont: 'sans',
  },
};

export function getResolvedTheme() {
  const presetKey = ((siteConfig as Record<string, any>).stylePreset || 'navy-gold-serif') as StylePreset;
  const preset = STYLE_PRESETS[presetKey] || STYLE_PRESETS['navy-gold-serif'];
  const custom = (siteConfig.theme || {}) as Record<string, any>;
  if (!custom.useCustomColors) {
    return preset;
  }
  return {
    navy: custom.navy || preset.navy,
    royal: custom.royal || preset.royal,
    gold: custom.gold || preset.gold,
    goldHover: custom.goldHover || preset.goldHover,
    goldInk: custom.goldInk || preset.goldInk,
    goldBright: custom.goldBright || preset.goldBright,
    goldSoft: custom.goldSoft || preset.goldSoft,
    goldBorder: custom.goldBorder || preset.goldBorder,
    headingFont: preset.headingFont,
  };
}

/**
 * Safely joins a path with Astro's configured BASE_URL so links work
 * both on https://user.github.io/repo/ and on custom domains (/).
 */
export function url(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return base ? `${base}/` : '/';
  return `${base}${clean}`;
}

/**
 * Builds a localized path (/page/ for EN, /zh/page/ for ZH).
 */
export function langUrl(lang: Lang, path: string = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'zh') {
    return url(clean === '/' ? '/zh/' : `/zh${clean}`);
  }
  return url(clean);
}

/**
 * Builds an absolute canonical URL for SEO, hreflang, sitemap, and llms.txt.
 */
export function absoluteUrl(path: string): string {
  const origin = (import.meta.env.SITE || siteConfig.site.url || 'https://example.github.io').replace(/\/$/, '');
  return `${origin}${url(path)}`;
}

/**
 * Returns CRM Ref Tag settings for WhatsApp receptionist routing.
 */
export function getCrmConfig() {
  const crm = ((siteConfig.contact as Record<string, any>).crm || {}) as Record<string, any>;
  return {
    appendRefTags: crm.appendRefTags === true,
    tagPrefix: typeof crm.tagPrefix === 'string' && crm.tagPrefix.trim() ? crm.tagPrefix.trim() : 'WEB',
  };
}

/**
 * Builds a pre-filled WhatsApp link (wa.me), optionally appending a CRM Ref Tag
 * like `[Ref: WEB-LAUNCH]` when contact.crm.appendRefTags is true.
 */
export function waLink(message: string, refCode?: string): string {
  const num = (siteConfig.contact.whatsappNumber || '').replace(/[^0-9]/g, '');
  const { appendRefTags, tagPrefix } = getCrmConfig();
  const finalMsg =
    appendRefTags && refCode ? `${message}\n[Ref: ${tagPrefix}-${refCode}]` : message;
  return `https://wa.me/${num}?text=${encodeURIComponent(finalMsg)}`;
}

/**
 * Splits a headline containing {highlighted} token into parts.
 */
export function splitHighlight(text: string): { before: string; highlight: string; after: string } {
  const match = text.match(/^(.*)\{(.+?)\}(.*)$/);
  if (!match) return { before: text, highlight: '', after: '' };
  return { before: match[1], highlight: match[2], after: match[3] };
}

export function formatRM(amount: number): string {
  return 'RM ' + Math.round(amount).toLocaleString('en-MY');
}
