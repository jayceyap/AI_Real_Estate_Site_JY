# Malaysia Real Estate Website Template (KL & PJ · EN/中文 · Solo & Team)

A fast, numbers-led real estate website template built for Malaysian Real Estate Negotiators (RENs) and Agency Teams focusing on **Kuala Lumpur** and **Petaling Jaya**.

Designed so participants can fork/clone it into their own **GitHub account**, customize it in minutes with **any AI code maker** (Cursor, Claude Code, Antigravity, Windsurf, Bolt, Replit, GitHub Copilot), host it free on **GitHub Pages**, and get indexed in **Google, ChatGPT, Claude, and Gemini**.

---

## Key Features
- **Solo REN & Agency Team Modes:** Switch `"mode": "solo"` or `"mode": "team"` in `site.config.json` (includes a live preview switcher bar that you turn off before launch).
- **New Launch Only, Subsale Only, or Both:** Toggle `features.showNewLaunches`, `features.showListings`, `features.showSellingPage`, `features.showValuationPage`, and `features.showResultsPage` in `site.config.json` — header, footer, homepage, sitemap, and `llms.txt` adapt automatically.
- **4 Built-In Style Presets + Custom Colors:** Switch `stylePreset` (`navy-gold-serif`, `navy-gold-sans`, `emerald-gold-serif`, `charcoal-bronze-sans`) or set `theme.useCustomColors: true` for custom brand hexes.
- **First-Time AI Setup Interview ([`START_HERE.md`](./START_HERE.md)):** Tell any AI code maker *"Read `START_HERE.md` and guide me"* — it interviews you in 4 short rounds, imports your listings/links, translates EN & 中文, and builds cleanly.
- **True Bilingual Pre-Rendered URLs (`EN` & `中文`):** Static HTML at `/` and `/zh/` with mutual `hreflang` tags.
- **Malaysia Calculator Suite (`/tools/`):**
  1. DSR & Max Home Loan Eligibility (90%/70% LTV, 35-year / age 70 cap)
  2. MOT Stamp Duty, SRO 2023 Legal Fees & Entry Cost (with First-Time Buyer exemption toggle)
  3. Sell / Upgrade & RPGT Net Proceeds
  4. Rental Yield & Monthly Cashflow
  - Every calculator serializes user inputs into a **pre-filled WhatsApp message** and supports **1-Page PDF Print**.
- **KL & PJ Focus:** Dedicated AEO/GEO-structured `/kl/` and `/pj/` neighborhood guides (PSF tables, yields, transit, FAQs) plus filterable `/new-launches/` and `/listings/`.
- **SEO & AI Search Ready:** Auto-generated `robots.txt`, bilingual `sitemap.xml`, `/llms.txt`, and Schema.org JSON-LD `@graph`.
- **1-Click GitHub Pages Deploy:** Built-in `.github/workflows/deploy.yml` auto-detects `username.github.io/repo` subpaths or your custom domain.

---

## Quick Start for Participants
1. Click **Use this template** on GitHub to copy this repository into your own GitHub account.
2. Open your repository in your preferred AI code maker (or run locally with `npm install && npm run dev`).
3. Copy the prompt from [`CUSTOMIZE_PROMPT.md`](./CUSTOMIZE_PROMPT.md) and paste it into your AI code maker.
4. Push your changes to `main` and follow [`LAUNCH_CHECKLIST.md`](./LAUNCH_CHECKLIST.md) to enable GitHub Pages and submit to Google, Bing (ChatGPT), and Brave (Claude).
