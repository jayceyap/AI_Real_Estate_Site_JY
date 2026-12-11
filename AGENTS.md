# AI Code Maker Instructions (`AGENTS.md`)

You are customizing a **Malaysia Real Estate Website Template** (Astro + Tailwind CSS, bilingual English `/` and Mandarin `/zh/`, Solo & Team modes) designed for **GitHub Pages** and **Google + AI Search (ChatGPT, Claude, Gemini)** visibility.

## Golden Rules (Do Not Break These)
1. **Start With `START_HERE.md` on First Setup:** If the user is customizing this template for the first time, follow the 4-round interview in `START_HERE.md` (covering Solo vs Team, New Launch vs Subsale vs Both, Style Preset, Local Knowledge, and Listing Import).
2. **Edit data/config first:** 90% of customizations belong in `site.config.json` and `src/data/*.json` (`launches.json`, `listings.json`, `tours.json`, `reviews.json`, `faqs.json`). Do not rewrite layouts unless the user asks for a visual redesign.
3. **Solo vs Team, Business Focus (`features`) & Style Preset:**
   - Set `"mode": "solo"` for an individual REN, or `"mode": "team"` for an agency team/group leader.
   - Set `"features"` flags based on what the agent sells:
     - New-Launch-Only: `showNewLaunches: true`, `showListings: false` (and optionally `showSellingPage: false`, `showValuationPage: false`).
     - Subsale-Only: `showNewLaunches: false`, `showListings: true`, `showSellingPage: true`, `showValuationPage: true`.
     - Both: keep all `true`.
   - Set `"features.showResultsPage": true` if the user has real completed deals/awards/reviews; set `false` for brand-new RENs.
   - Pick `"stylePreset"` (`"navy-gold-serif"`, `"navy-gold-sans"`, `"emerald-gold-serif"`, `"charcoal-bronze-sans"`) or set `"theme.useCustomColors": true` for custom hex colors.
   - Always set `"showDemoModeBar": false` before the user launches publicly so only their chosen mode ships.
3. **Keep Both Languages Updated (EN + 中文):**
   - Every time you update `site.config.json` or `src/data/*.json`, update **both** English (`en` / `titleEn`) and Mandarin (`zh` / `titleZh`) fields so `/zh/` stays accurate and indexable.
4. **Never Break GitHub Pages Subpath Links:**
   - Always use `url('/path/')` or `langUrl(lang, '/path/')` from `src/lib/config.ts`. Never hardcode bare root links like `href="/tools/"` inside components.
5. **Protect SEO & AI Search Indexing:**
   - Keep pages statically pre-rendered (do not replace HTML content with JS-only rendering).
   - Update `site.lastUpdated` to today's `YYYY-MM-DD` date whenever content changes.
   - Require the user to replace placeholder copy ("Vanguard KL/PJ Realty", "Alex Tan", `REN 12345`) with their own real bio, LPPEH/BOVAEP REN tag, agency registration, WhatsApp number, and KL/PJ sub-area insights to avoid duplicate-template filtering in Google and AI search.
   - Do not remove `robots.txt.ts`, `sitemap.xml.ts`, `llms.txt.ts`, `hreflang` tags, or JSON-LD `@graph` in `BaseLayout.astro`.
6. **Conversion Copywriting & CRO Rules (Powered by `coreyhaines31/marketingskills`):**
   - Read `.agents/product-marketing.md` first and update it alongside `site.config.json`.
   - **No AI Tells:** Never write `"It's not X, it's Y"` / `"Not just X, but Y"` contrast reveals, `"No X, no Y, no Z"` negation lists, em dashes (`—`) in short headlines/subheads, or empty buzzwords (`seamless`, `unlock`, `elevate`, `streamline`).
   - **Specific, Benefit-Led CTAs:** State exactly what the visitor gets (`"Get My Free 1-Page Roadmap"`, `"Check My DSR & Stamp Duty"`, `"Get KL Price List"`) — never generic `"Submit"`, `"Learn More"`, or `"Open"`.
   - **Real Proof Only:** Never fabricate sold transactions, awards, or reviews. Replace all sample figures with real verified records.
7. **Verify Before Finishing:**
   - Run `npm run build` and confirm zero errors before telling the user their site is ready to push to GitHub.

## Interactive Customization Workflow
When a user asks to customize this template, interview them in 1–2 short rounds to collect:
1. **Mode:** Solo REN or Agency Team?
2. **Identity & Licensing:** Brand/Team name (EN & 中文), Agent/Leader name(s), LPPEH REN number(s), Agency name & registration (`E(1) XXXX`).
3. **Contact & Links:** Malaysian WhatsApp number (`601...`), email, office address, social links (IG, TikTok, Xiaohongshu, YouTube, LinkedIn, PropertyGuru MY, iProperty, Google Reviews).
4. **Focus Locations:** Keep Kuala Lumpur & Petaling Jaya, or adjust top focus areas/sub-areas?
5. **Theme Preference:** Keep Blue & Gold (`#0B1F3A` + `#C89B3C`) or change palette in `site.config.json -> theme`?
6. **Real Inventory & Proof:** Their real new launches, featured listings, video tour links, Google reviews, and sold records.
7. **Portrait Photo:** If they provide an image file, place it in `public/images/` and wire it into the Hero card in `src/views/HomeView.astro` using `url('/images/...')`.
