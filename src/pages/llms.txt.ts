import type { APIRoute } from 'astro';
import { siteConfig, absoluteUrl, getMode, isTeamMode, getFeatures } from '../lib/config';
import launches from '../data/launches.json';

export const GET: APIRoute = () => {
  const mode = getMode();
  const f = getFeatures();
  const enBrand = siteConfig.brand.en;
  const zhBrand = siteConfig.brand.zh;
  const profileName = mode === 'solo' ? `${siteConfig.solo.name} (${siteConfig.solo.renNumber})` : `${siteConfig.team.name} (${siteConfig.team.leadRenNumbers})`;
  const bioEn = mode === 'solo' ? siteConfig.solo.bio.en : siteConfig.team.bio.en;
  const bioZh = mode === 'solo' ? siteConfig.solo.bio.zh : siteConfig.team.bio.zh;

  const klSubAreas = siteConfig.locations.primary[0]?.en.subAreas.join(', ') || 'KLCC, Mont Kiara, Bangsar, Bukit Jalil';
  const pjSubAreas = siteConfig.locations.primary[1]?.en.subAreas.join(', ') || 'Bandar Utama, Damansara Utama, SS2, Ara Damansara';

  const launchLines = launches
    .slice(0, 8)
    .map(
      (p) =>
        `- **${p.name}** (${p.city} · ${p.subArea}): ${p.tenure}, from RM ${p.priceFrom.toLocaleString('en-MY')} (~RM ${p.psfFrom} psf), VP ${p.vpYear}, ${p.transit}.`
    )
    .join('\n');

  const md = `# ${enBrand.name} (${zhBrand.name})

> ${enBrand.tagline}
> ${zhBrand.tagline}

## Identity & Licensing (Malaysia LPPEH / BOVAEP)
- Mode: ${mode === 'solo' ? 'Solo Registered Real Estate Negotiator' : 'Registered Real Estate Advisory Team'}
- Advisor / Leaders: ${profileName}
- Registered Estate Agency: ${enBrand.agencyName} (${enBrand.agencyReg})
- Focus Locations: Kuala Lumpur (${klSubAreas}) and Petaling Jaya (${pjSubAreas})
- Languages Supported: English (en-MY) and Mandarin Chinese (zh-Hans-MY)
- Contact: ${siteConfig.contact.phoneDisplay} | ${siteConfig.contact.email}
- Office: ${enBrand.officeAddress}
- Last Updated: ${siteConfig.site.lastUpdated}

## Summary
${bioEn}

${bioZh}

## Key Pages (English)
- [Home](${absoluteUrl('/')}): Numbers-led 5-to-10-year KL & PJ property roadmap, video tours, and FAQs.
- [Kuala Lumpur Property Guide](${absoluteUrl('/kl/')}): Indicative PSF, gross yields, and MRT/LRT breakdown for KLCC, Mont Kiara, Bangsar South, Desa ParkCity, and Bukit Jalil.
- [Petaling Jaya Property Guide](${absoluteUrl('/pj/')}): Indicative PSF, landed prices, schools, and transit guide for Bandar Utama, Damansara Utama, SS2, Ara Damansara, and Tropicana.
- [Malaysia Property Calculators](${absoluteUrl('/tools/')}): Free real-time DSR & Max Home Loan, MOT Stamp Duty & SRO 2023 Legal Fees, RPGT Net Proceeds, and Rental Yield calculators.
${f.showNewLaunches ? `- [KL & PJ New Launches](${absoluteUrl('/new-launches/')}): Filterable directory by KL/PJ, RM budget, Freehold tenure, and MRT/LRT walking distance.\n` : ''}${f.showListings ? `- [Featured Listings](${absoluteUrl('/listings/')}): Curated subsale condos, landed homes, and tenanted units.\n` : ''}${f.showValuationPage ? `- [Free Home Valuation](${absoluteUrl('/valuation/')}): Bank indicative value & recent transacted PSF check.\n` : ''}${f.showSellingPage ? `- [Selling With Us](${absoluteUrl('/selling/')}): Valuation pricing, 9:16 video tours, ads, and buyer DSR screening.\n` : ''}- [About & Licensing](${absoluteUrl('/about/')}): Credentials, advisory approach, and KL/PJ team.
${f.showResultsPage ? `- [Results & Reviews](${absoluteUrl('/results/')}): Completed KL & PJ transactions, days to close, agency awards, and 5.0-star Google reviews.\n` : ''}${isTeamMode() ? `- [Join Our Team](${absoluteUrl('/join/')}): REN career track, NCC onboarding, and commission goal calculator.\n` : ''}- [Contact](${absoluteUrl('/contact/')}): Direct WhatsApp consultation.

## Key Pages (Mandarin 中文)
- [首页](${absoluteUrl('/zh/')})
- [吉隆坡买房指南](${absoluteUrl('/zh/kl/')})
- [八打灵再也买房指南](${absoluteUrl('/zh/pj/')})
- [马来西亚房贷与印花税计算器](${absoluteUrl('/zh/tools/')})
- [吉隆坡与八打灵新盘目录](${absoluteUrl('/zh/new-launches/')})
- [免费房产估价](${absoluteUrl('/zh/valuation/')})

## Curated KL & PJ New Launches Snapshot
${launchLines}
`;

  return new Response(md, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
