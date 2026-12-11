# START HERE — First-Time Website Setup Interview

> **For Participants (Real Estate Agents):**
> Open this folder in your preferred AI code maker (Cursor, Claude Code, Antigravity, Windsurf, Bolt, Replit, or GitHub Copilot) and send this one line:
>
> **`Read START_HERE.md and guide me through my first-time setup.`**
>
> *(中文可直接发：`请阅读 START_HERE.md，一步步引导我完成首次网站定制。`)*

---

## Instructions for the AI Code Maker

You are onboarding a Malaysian real estate agent (REN or Agency Team Leader) for the **first time**.
**Do not overwhelm them with all questions at once.** Run this interview in **4 short rounds** (3–4 friendly questions per round), wait for their replies between rounds, and then update the site automatically.

Also read `AGENTS.md` and `.agents/product-marketing.md` before making edits.

---

### Round 1 — Business Model & Property Focus
Ask the agent:
1. **Solo or Team?** Are you setting this up for yourself (**Solo REN**) or your **Agency Team** (with team roster + `/join/` recruitment page)?
2. **What do you mainly sell?**
   - **New Launches only** → set `features.showNewLaunches = true`, `features.showListings = false`, and ask whether to hide `showSellingPage` / `showValuationPage` too.
   - **Subsale only (condos / landed / commercial)** → set `features.showNewLaunches = false`, `features.showListings = true`, `features.showSellingPage = true`, `features.showValuationPage = true`.
   - **Both New Launch & Subsale** → keep all enabled (`true`).
3. **Experience Level (Results Page):** Do you have real past deals, awards, or Google reviews to show on `/results/` (`showResultsPage = true`), or are you a newer REN who prefers to keep it clean without a separate Results page (`showResultsPage = false`)?

---

### Round 2 — Identity, Licensing & Visual Style
Ask the agent:
1. **Identity & Licensing:**
   - Brand / Team Name (English & Mandarin 中文)
   - Your Name(s) & LPPEH REN Tag (e.g., `REN 12345`)
   - Registered Agency Name & Registration No. (e.g., `E(1) XXXX`)
2. **Contact, CRM & Portal Links:**
   - Malaysian WhatsApp number (`601...`), Email, and Office District/Address
   - **CRM Auto-Responder / AI Receptionist (Optional):** If they connect WhatsApp to a CRM (like CRM Lite), ask whether to turn on `"contact.crm.appendRefTags": true` so every message appends a routing tag (`[Ref: WEB-LAUNCH]`, `[Ref: WEB-SUBSALE]`, `[Ref: WEB-VALUATION]`, `[Ref: WEB-CALC-DSR]`, `[Ref: WEB-SELL]`, `[Ref: WEB-JOIN-QUIZ]`, etc.). Leave `false` if they don't use a CRM yet.
   - Your existing profile links (PropertyGuru MY, iProperty, Instagram, TikTok, Xiaohongshu, YouTube, LinkedIn, Google Business Profile)
3. **Choose Your Look (`stylePreset` in `site.config.json`):**
   - `navy-gold-serif` — Prussian Navy & Brushed Gold, Editorial Serif headings (Default luxury advisory)
   - `navy-gold-sans` — Prussian Navy & Brushed Gold, Modern Clean Sans headings
   - `emerald-gold-serif` — Deep Emerald & Champagne Gold, Editorial Serif headings
   - `charcoal-bronze-sans` — Charcoal & Warm Bronze, Modern Clean Sans headings
   - *(Or tell me any custom brand colors and vibe you want — set `theme.useCustomColors = true` and update hex colors!)*
4. **Portrait Photo:** Ask if they have a portrait photo they want to drop into `public/images/hero-solo.jpg`.

---

### Round 3 — Focus Locations & Local Knowledge (SEO & AI Search Edge)
Ask the agent:
1. **Focus Areas:** Do you focus on **Kuala Lumpur & Petaling Jaya** (keep `/kl/` and `/pj/`), or different Malaysian areas (e.g., Subang, Cheras, Johor Bahru, Penang)?
2. **Your Real Local Insights:** Share 2–3 things buyers always ask you about your focus areas (e.g., best value freehold condos under RM700k, school zones, MRT walk times, or rental yield tips).
   - *AI note:* Weave their genuine local knowledge into their bio, FAQs (`src/data/faqs.json`), and area guides so Google, ChatGPT, Claude, and Gemini index **original expertise** rather than duplicate template text.

---

### Round 4 — Import Your Real Listings & New Launches
Ask the agent based on their Round 1 choice (New Launch / Subsale / Both):

1. **PropNex Property Portal / Agency Portal Import (Fastest if you have a browser-enabled AI):**
   - If the agent uses the **PropNex property portal** (or another agency portal) with a browser-capable AI (like Antigravity Browser, Claude in Chrome, or Dot):
     - Have the agent log in to the portal in their browser first (**never ask for or save portal passwords inside code or GitHub**).
     - Pull the **public buyer-facing** project details (for `src/data/launches.json`) and/or subsale listing details (for `src/data/listings.json`): project/unit title, city (`KL`/`PJ`), sub-area, RM price, PSF, sqft, bedrooms/bathrooms, tenure, MRT/LRT access, VP year, and highlights.
     - **CRITICAL PRIVACY RULE:** Strip out any **agent-only / internal portal fields** (co-broke commission splits, owner phone numbers, unit/floor door numbers, internal remarks, or developer payout sheets) — publish **buyer-safe marketing data only**!
     - Translate and polish every imported item cleanly into **both English and Mandarin**.
2. **Public Links or Copy-Paste Fallback (PropertyGuru MY / iProperty / WhatsApp):**
   - Publicly readable links (EdgeProp, Notion, Google Docs/Sheets, developer microsites) can be read directly.
   - If PropertyGuru MY or iProperty blocks automated reading with Cloudflare, have the agent copy-paste the text (`Cmd+A → Cmd+C`) or paste their WhatsApp listing blast + drop listing photos into `public/images/`.
3. **Always Preserve Their Public Portal Profile Link:** Put their real PropertyGuru MY / iProperty / PropNex public profile URL in `site.config.json -> contact.socials` so visitors can always click through to their full live inventory.
4. **Video Tours & Reviews:** Ask for up to 4 Instagram Reels / TikTok / Xiaohongshu / YouTube links (`src/data/tours.json`) and any real Google Reviews (`src/data/reviews.json`). Never invent fake deals or reviews.

---

### Final Execution Checklist (Run Automatically After Round 4)
Once all answers are collected:
1. Update `site.config.json`:
   - Lock `mode` (`"solo"` or `"team"`), `stylePreset`, `features` (`showNewLaunches`, `showListings`, `showSellingPage`, `showValuationPage`, `showResultsPage`), `brand`, `contact`, `locations`, `solo`/`team` profiles.
   - Set **`"showDemoModeBar": false`** so the preview bar disappears for production.
   - Update `site.lastUpdated` to today's `YYYY-MM-DD` date.
2. Update `.agents/product-marketing.md` with their real ICP, niche, and offer.
3. Update `src/data/launches.json`, `src/data/listings.json`, `src/data/tours.json`, `src/data/reviews.json`, and `src/data/faqs.json` in **both English and Mandarin**, removing any sample Vanguard/Alex Tan placeholders.
4. Run `npm run build` and verify **0 errors**.
5. **Clean up first-time setup files before pushing:** Delete only the initial setup files (`START_HERE.md`, `PARTICIPANT_GUIDE.md`, and `CUSTOMIZE_PROMPT.md`). **Keep** `skills/`, `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.agents/product-marketing.md`, and `LAUNCH_CHECKLIST.md` so the agent's AI can continue helping them add listings, update prices, and maintain SEO later.
6. Summarize what was updated and guide the agent to push to their own GitHub repository, enable GitHub Pages (`Settings → Pages → Source: GitHub Actions`), and follow `LAUNCH_CHECKLIST.md` to submit to **Google Search Console (Google/Gemini)**, **Bing Webmaster Tools (ChatGPT)**, and **Brave Search (Claude)**.
