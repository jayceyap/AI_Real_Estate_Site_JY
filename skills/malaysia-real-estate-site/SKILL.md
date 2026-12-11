---
name: malaysia-real-estate-site
description: "Build, customize, and deploy a bilingual (English & Mandarin) Malaysia real estate website for Solo RENs or Agency Teams (KL, PJ, or nationwide) using the jayceyap/AI_Real_Estate_Site_JY Astro template — complete with Malaysia DSR/MOT/RPGT/Rental Yield calculators, New Launch/Subsale toggles, PropNex portal listing import, WhatsApp CRM Ref Tags, GitHub Pages auto-deploy, and Google + ChatGPT/Claude/Gemini SEO."
---

# Malaysia Real Estate Website Builder Skill

Use this skill whenever a Malaysian real estate negotiator (REN) or agency team leader wants to create, customize, update listings on, or deploy their personal/team property website based on the `jayceyap/AI_Real_Estate_Site_JY` master template.

## Step 1: Check Whether the Template Is Already in the Workspace
1. Check if `site.config.json` and `START_HERE.md` exist in the current workspace.
2. If the workspace is empty, scaffold a fresh copy without `.git` history:
   ```bash
   npx -y degit jayceyap/AI_Real_Estate_Site_JY .
   npm install
   ```
   *(If the participant already clicked **Use this template** on GitHub and cloned their own repo, work directly inside their cloned repo and run `npm install`.)*

## Step 2: Run the 4-Round First-Time Setup Interview
Read `START_HERE.md`, `AGENTS.md`, and `.agents/product-marketing.md`, then interview the agent in **4 short rounds** (3–4 questions per round, waiting between rounds):

1. **Business Model & Inventory Focus:**
   - Solo REN (`"mode": "solo"`) vs Agency Team (`"mode": "team"` — includes team roster & `/join/` recruitment funnel).
   - Property focus (`features` in `site.config.json`):
     - **New Launches Only:** `showNewLaunches: true`, `showListings: false` (and optionally hide `showSellingPage` / `showValuationPage`).
     - **Subsale Only:** `showNewLaunches: false`, `showListings: true`, `showSellingPage: true`, `showValuationPage: true`.
     - **Both:** keep all `true`.
   - Experience level: `features.showResultsPage: true` for agents/teams with real sold deals/awards/reviews; `false` for brand-new RENs.
2. **Identity, LPPEH Licensing, CRM & Style Preset:**
   - Brand/Team name (EN & 中文), Agent name(s), LPPEH REN number (`REN XXXXX`), Agency name & registration (`E(1) XXXX`), WhatsApp number (`601...`), email, office district, and portal/social links (PropertyGuru MY, iProperty, IG, TikTok, Xiaohongshu, YouTube, LinkedIn, Google Business Profile).
   - **CRM Auto-Responder / AI Receptionist:** Ask if they connect WhatsApp to a CRM (e.g., CRM Lite). If yes, set `contact.crm.appendRefTags: true` so every WhatsApp message appends a routing tag (`[Ref: WEB-LAUNCH]`, `[Ref: WEB-SUBSALE]`, `[Ref: WEB-VALUATION]`, `[Ref: WEB-CALC-DSR]`, `[Ref: WEB-SELL]`, `[Ref: WEB-JOIN-QUIZ]`, etc.). Leave `false` if they do not use a CRM.
   - **Style Preset (`stylePreset`):**
     - `navy-gold-serif` (Prussian Navy & Brushed Gold, Editorial Serif — default)
     - `navy-gold-sans` (Prussian Navy & Brushed Gold, Modern Clean Sans)
     - `emerald-gold-serif` (Deep Emerald & Champagne Gold, Editorial Serif)
     - `charcoal-bronze-sans` (Charcoal & Warm Bronze, Modern Clean Sans)
     - Or set `theme.useCustomColors: true` with custom hex values.
3. **Focus Locations & Original Local Knowledge:**
   - Keep Kuala Lumpur (`/kl/`) & Petaling Jaya (`/pj/`) or adapt to their Malaysian focus areas.
   - Collect 2–3 real local insights from the agent to weave into their bio, area guides, and `src/data/faqs.json` so Google, ChatGPT, Claude, and Gemini index authentic local authority rather than duplicate template copy.
4. **Import Real Listings, New Launches, Tours & Reviews:**
   - **PropNex / Agency Portal:** If using a browser-capable AI, let the agent log in to their PropNex portal in their browser first (**never store portal passwords in code or GitHub**), then extract **buyer-safe details only** into `src/data/launches.json` and/or `src/data/listings.json`. **Always strip internal agent-only info** (owner phone numbers, exact door/unit numbers, co-broke splits, internal remarks).
   - **PropertyGuru MY / iProperty / WhatsApp Fallback:** If a portal blocks automated fetching with Cloudflare, never bypass bot checks — have the agent copy-paste the text (`Cmd+A` → `Cmd+C`) or WhatsApp blast and save photos into `public/images/`.
   - Translate and polish every imported entry in **both English and Mandarin (`zh`)**.

## Step 3: Design, Copy & SEO Guardrails (Never Break These)
- **Zero AI Copy Tells:** No `"It's not X, it's Y"` / `"Not just X, but Y"` contrast reveals, no `"No X, no Y, no Z"` lists, no em dashes (`—`) in short headlines/subheads, no generic CTAs (`Submit`, `Learn More`, `Open`), and no fabricated reviews or sold deals.
- **Architectural Visual Restraint:** Keep property photographs clean and un-cluttered (no floating pills over photos), keep `Newsreader` / `Plus Jakarta Sans` + `Noto Serif/Sans SC` typography crisp, and avoid repetitive SaaS card chrome.
- **GitHub Pages Subpath Safety:** Always use `url('/path/')` or `langUrl(lang, '/path/')` from `src/lib/config.ts` — never hardcode bare root links like `href="/tools/"`.
- **Protect SEO & AI Search Indexing:** Keep pre-rendered static HTML for `/` and `/zh/`, preserve `hreflang`, JSON-LD `@graph`, `robots.txt.ts`, `sitemap.xml.ts`, and `llms.txt.ts`.
- **Production Lock:** Before finishing, set `"showDemoModeBar": false`, replace all `"Vanguard KL/PJ Realty"` / `"Alex Tan"` / `"REN 12345"` placeholders, update `site.lastUpdated` to today's `YYYY-MM-DD`, and update `.agents/product-marketing.md`.

## Step 4: Verify, Clean Up & Guide Launch
1. Run `ASTRO_TELEMETRY_DISABLED=1 npm run build` (or `npm run build`) and confirm **0 errors**.
2. **Clean up workshop kit files before pushing to a public GitHub repo:** Remove `START_HERE.md`, `PARTICIPANT_GUIDE.md`, `CUSTOMIZE_PROMPT.md`, and `skills/` so the attendee's public repo only ships their own customized website (keep `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.agents/product-marketing.md`, and `LAUNCH_CHECKLIST.md` for ongoing listing updates).
3. Walk the agent through `LAUNCH_CHECKLIST.md`:
   - Push to their GitHub repo `main` branch and enable **Settings → Pages → Source: GitHub Actions**.
   - Submit their live URL / `sitemap.xml` to:
     1. **Google Search Console** (Google Search, AI Overviews & Gemini)
     2. **Bing Webmaster Tools** (ChatGPT Search & Copilot — 1-click import from Google Search Console)
     3. **Brave Search** (`search.brave.com/submit-url` — Claude Web Search)
