# Lessons learned

Read before starting work. Each entry: what went wrong, why, the rule that prevents it. When a lesson applies to every project, move it into the relevant skill and note "→ moved to <skill>".

| Date | What happened | Cause | Rule now | Where enforced |
|---|---|---|---|---|
| 2026-11-29 | Android app shipped with no styles; build succeeded | `next.config.ts` overwritten, Tailwind Turbopack loader removed | Merge config, never overwrite; check built CSS | → `android-capacitor`, screenshot `styles-missing` check |
| 2026-11-29 | Header under the status bar on Android 15 | Edge-to-edge without safe-area padding | `pt-safe`/`pb-safe` with inset + spacing | → `android-capacitor` templates |
| 2026-11-29 | CI workflow invalid (`hashFiles` in job-level `if`) | Function not available at job level | Detect job with outputs | → `.github/workflows/ci.yml` |
| 2026-11-29 | RTL skill had no Persian digits, Solar Hijri calendar, money format; time zone hard-coded to Baghdad | Skill written for Iraqi device dashboards only | One `APP_LOCALE` config: lang, digits (3 systems), calendar, time zone, money; `toLatinDigits` for input | → `arabic-rtl-ui` (tested) |
| 2026-11-29 | Persian UI showed "۴ سفارش" as "۴۰ سفارش" | Middle-dot separator "·" looks like Persian/Arabic-Indic zero | No "·" next to Persian/Arabic digits; bar element or "،" | → `arabic-rtl-ui`; caught only by looking at screenshots |
| 2026-11-29 | Lint failed after `cap sync` | eslint scanned `android/.../assets/public` (built JS) | Ignore `android/**` in eslint config | → `android-capacitor` |
| 2026-11-29 | Owner: "I heard no proposals from the UI designer" at concept review | Visual direction was scheduled after the design freeze; neutral prototype felt unfinished | Three visual options shown with the concept; user picks at the freeze | → `CLAUDE.md` Phase 2, `product-discovery` |
| 2026-11-29 | Glass bars looked broken in screenshots; script ignored `allViewports`; gate needed `lock=off` in every route | Script took full-page shots only, no per-run query | `--viewport-only`, `--query`, `allViewports` added and tested | → `ui-quality` script |
| 2026-11-29 | Owner asked for glass (banned pattern) | Owner preference | Allowed per project as a recorded decision; chrome only, stronger sheets, solid fallback | → `ui-quality` section 3 |
| 2026-11-29 | Owner: "scanning does not work" in the prototype | Camera scanning and sharing were simulated | Prototype uses real camera scanning (bundled ML Kit) and real share sheet; only hardware not yet chosen stays simulated | → `android-capacitor`, `product-discovery` Step 3 |
| 2026-11-29 | Owner: orders screen chaotic; search/filter chip bar on every page wastes space | Every status always shown; mixed filter chips; permanent search field | List pattern: collapsed search, one filter sheet, one segmented control, pills only when outstanding | → `ui-quality` 4b |
| 2026-11-29 | Section titles and badges rendered at normal weight; build and screenshots passed | Theme reset `--font-weight-*: initial` removed `font-bold`/`font-medium`, Tailwind silently emits nothing for unknown utilities | After resetting a theme namespace, scan code for utilities of that namespace that no longer exist (add a check script) | → `ui-quality` (to add), found by ux-designer reading code |
| 2026-11-29 | Architect had to improvise for a software-only, local-first app | Template assumed device projects and Supabase | Non-device ADR list; local-first SQLite and sideload release in `android-capacitor` | → `system-architect`, `android-capacitor` |
