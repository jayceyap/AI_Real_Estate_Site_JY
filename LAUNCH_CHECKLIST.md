# Go-Live & AI Search Indexing Checklist

This template automatically builds:
- Pre-rendered static HTML for **English (`/`)** and **Mandarin (`/zh/`)** with `hreflang`
- Schema.org **JSON-LD (`RealEstateAgent`, `WebSite`, `BreadcrumbList`, `FAQPage`)**
- **`/robots.txt`** allowing Google, Bing, Brave, ChatGPT (`OAI-SearchBot`), Claude (`Claude-SearchBot`), and Perplexity (`PerplexityBot`)
- **`/sitemap.xml`** with bilingual alternate links
- **`/llms.txt`** structured Markdown summary for AI assistants

Follow this 10-minute checklist after customizing your site so Google, ChatGPT, Claude, and Gemini actually index and recommend you.

---

## Step 1: Publish Free on GitHub Pages
1. Push your customized code to the `main` branch of your GitHub repository.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait ~60 seconds for the **Actions** tab workflow to turn green. Your site is now live!
5. *(Recommended for real ranking)* Connect a custom domain (~RM50/yr, e.g., `yournameklpj.com`):
   - Put `"customDomain": "yournameklpj.com"` in `site.config.json` and push.
   - Add GitHub Pages `A` / `CNAME` DNS records at your domain registrar and enable **Enforce HTTPS** in GitHub Settings → Pages.

---

## Step 2: Submit Your URL to All 3 Search Indexes Behind AI Apps

| AI Platform | Search Index Behind It | Action to Take (Free) |
|---|---|---|
| **Google Search, AI Overviews & Gemini** | Google Index | Go to [Google Search Console](https://search.google.com/search-console) → Add your site → Submit `sitemap.xml` |
| **ChatGPT Search & Microsoft Copilot** | Bing Index | Go to [Bing Webmaster Tools](https://www.bing.com/webmasters) → Import from Google Search Console (1 click) or submit `sitemap.xml` |
| **Claude Web Search** | Brave Search Index | Go to [search.brave.com/submit-url](https://search.brave.com/submit-url) → Submit your homepage URL |

---

## Step 3: Avoid the "Duplicate Template" Penalty
If 50 agents publish the same demo text, Google and AI assistants will filter out duplicates. Before submitting:
- [ ] Replaced `"Vanguard KL/PJ Realty"`, `"Alex Tan"`, and `"REN 12345"` everywhere in `site.config.json`
- [ ] Set `"showDemoModeBar": false` in `site.config.json`
- [ ] Added your own bio, real KL/PJ sub-areas, real WhatsApp number, and real Google Reviews
- [ ] Added at least 3–5 real new launches or listings you actively market in `src/data/`
- [ ] Replaced the hero avatar card with your real portrait photo in `public/images/`

---

## Step 4: Build Third-Party Consensus (So AI *Recommends* You)
Indexing gets your site into the database; **third-party consistency** gets ChatGPT, Claude, and Gemini to recommend you on shortlists:
1. Create or update your **Google Business Profile** with your exact name, REN tag, Kuala Lumpur / Petaling Jaya service area, and website URL.
2. Use the **exact same brand name, REN number, and KL/PJ positioning** on **PropertyGuru MY, iProperty, LinkedIn, Instagram, TikTok, Xiaohongshu, and YouTube**—and link them all inside `site.config.json -> contact.socials` (they automatically populate your JSON-LD `sameAs` links).
3. Update `site.lastUpdated` and refresh your KL/PJ PSF numbers and launches every quarter—AI search heavily rewards dated, fresh local data.
