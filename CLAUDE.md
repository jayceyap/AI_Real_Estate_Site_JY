# Claude Code Instructions (`CLAUDE.md`)

Read and follow all rules in `AGENTS.md` before editing files.

Quick reminders:
- Primary customization files: `site.config.json` and `src/data/*.json`.
- Lock `"mode"` to `"solo"` or `"team"` and set `"showDemoModeBar": false` before publishing.
- Keep English and Mandarin (`zh`) fields synchronized across all JSON files.
- Always use `url()` / `langUrl()` from `src/lib/config.ts` so GitHub Pages subpaths never break.
- Run `npm run build` after editing to verify static HTML, `sitemap.xml`, `robots.txt`, and `llms.txt` compile cleanly.
