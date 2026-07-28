# Session Memory - Tra Duong Nhan Affiliate

Last updated: 2026-07-28

## Canonical Working Location (DO NOT ASK AGAIN)
- Standalone root (current, confirmed 2026-07-22): `D:\Hungniwaco\CODEX\Tra-duong-nhan`
- App root: `D:\Hungniwaco\CODEX\Tra-duong-nhan\tra-duong-nhan-affiliate`
- Always edit inside app root unless explicitly requested.
- Note: an older note in this file pointed to `D:\Hungniwaco\Claude Code\tra-duong-nhan-website\...` — folder was moved/renamed at some point before 2026-07-22. Git remote is unchanged (`hungniwaco-stack/traduongnhan`), so if in doubt, verify by `git remote -v` rather than trusting either path blindly.
- Related but separate folder with SEO audit source material: `D:\Dropbox\01. DỰ ÁN 2026\INDEX\traduongnhan.shop` (cloud-synced via Dropbox, contains `ACTION-PLAN.md`, `FULL-AUDIT-REPORT.md`, `findings/`, `cluster/cluster-briefs/`). The audit there (dated 2026-07-20) was done via SERP analysis, not a direct crawl — many of its "critical" findings were already fixed in code before the audit ran. Don't trust its findings without checking actual code/live site first. The `cluster/cluster-briefs/*.md` files are SEO outlines with fabricated-sounding scientific citations/stats/prices — reuse only their topic and target keywords, never copy specific claims verbatim (see Content Quality Rules below).

## Domain & Deployment (LOCKED)
- Production domain: `https://traduongnhan.shop`
- GitHub Pages repo: `https://github.com/hungniwaco-stack/traduongnhan`
- GitHub Pages custom domain is connected and HTTPS is enforced.
- DNS target (Hostinger) uses GitHub Pages standard A records and `www` CNAME.

## Technical Routing Rules (LOCKED)
- For custom domain deployment, DO NOT use repository `basePath` (`/traduongnhan`).
- `next.config.mjs` should remain export-only without `basePath` and `assetPrefix` for current custom domain setup.
- Keep helper `lib/withBasePath.ts` with empty base path for current domain setup.

## Branding & UI (CURRENT)
- Brand: `TRÀ DƯỠNG NHAN`
- Header logo source: `public/images/brand/logo.png`
- Logo has been replaced by user-provided file and enlarged for stronger recognition.
- Primary theme direction: herbal, warm, premium; improved CTA contrast already applied.

## Product/Content Rules (LOCKED)
- Product images use: `/images/products/01.jpg` to `/images/products/06.jpg` in order.
- Card image crop should prioritize top content: `object-position: top center`.
- If `priceSale === priceOriginal`, show only one sale price (hide original strikethrough and discount badge).
- Short descriptions must NOT include phrase like `(giá gốc ...)`.
- Product review titles must NOT start with `Review` prefix.

## Affiliate Links (CURRENT)
- 4kg combo product affiliate link is locked to:
  - `https://s.shopee.vn/4qCseh5TIq`

## Content Quality Rules (LOCKED)
- Vietnamese diacritics must be correct everywhere (no mojibake like `TrÃ`, `Ä`, `á»`). Found and fixed one real instance in `data/site.ts` (product `gao-lut-hoa-hong`, `whoFor` field) on 2026-07-22 — worth a full-file grep (`[a-zA-Z]\?[a-zA-Z]|�`) after any bulk data edit.
- Keep schema strategy: `Article`, `FAQPage`, `BreadcrumbList`, plus `Organization` (site-wide, in `app/layout.tsx`) and `Product` (per product page) — both added 2026-07-22.
- `Product` schema is now added on `app/san-pham/[slug]/page.tsx` using only real available fields (name, image, description, brand, offers: price/currency/availability). Do NOT add `aggregateRating` or `review` fields — no real customer rating data exists; fabricating counts/scores would violate the no-fake-claims rule below.
- **No fabricated claims rule**: site voice uses only hedged language ("hỗ trợ", "có thể", "thường được dùng"). Never add specific scientific citations, study statistics, drug-interaction details, or specific review counts/ratings unless verifiably real. This applies especially when adapting the Dropbox `cluster-briefs/` content outlines into actual posts — write in the site's existing cautious style instead of copying their invented citations/numbers.
- Never invent fictional product names/prices/SKUs in content — always tie articles/comparisons to the 6 real products in `data/site.ts`.

## Conversion/UX Upgrades Already Applied
- Added trust blocks and social-proof section on homepage.
- Added sticky mobile CTA on article pages.
- Added internal linking clusters in category pages.
- Added image/logo width-height and decoding hints to reduce layout shift.

## Site Architecture Facts (CURRENT, added 2026-07-22)
- Stack: Next.js 14 App Router, static export (`output: "export"` in `next.config.mjs`), deployed via `.github/workflows/deploy-pages.yml` to GitHub Pages on push to `main`.
- `data/site.ts` is the single source of truth: `products` array (6 items) and `posts` array (15 items as of 2026-07-22, up from 11).
- `lib/seo.ts` exports `buildMetadata({title, description, path, image?})` — use this for ALL page `metadata`/`generateMetadata` instead of writing raw `Metadata` objects. Reason: Next.js does not merge nested `openGraph`/`twitter` objects from the root layout into child pages that omit them, so every page must produce its own complete OG/Twitter block or it silently inherits the homepage's.
- Product detail pages: `app/san-pham/[slug]/page.tsx` (slug = `product.id`), added 2026-07-22, linked from `ProductCard`, included in `app/sitemap.ts`.
- Product catalog index: `app/san-pham/page.tsx` (added 2026-07-27) — lists all 6 products via `ProductCard`, has its own `BreadcrumbList`+`ItemList` schema. Linked from main nav ("Danh mục sản phẩm" in `LayoutBits.tsx`) and from homepage CTA under "Top sản phẩm trà được gợi ý". Added to `app/sitemap.ts` static routes. This closed a real gap: before, there was no single page listing all products — they were scattered across homepage sections only.
- JSON-LD locations: `Organization` in `app/layout.tsx` (site-wide); `Article`+`BreadcrumbList`+`FAQPage` in `app/bai-viet/[slug]/page.tsx`; `Product`+`BreadcrumbList` in `app/san-pham/[slug]/page.tsx`.
- `BlogPost` type has optional `updatedAt?: string` field (added 2026-07-22). The 11 original posts have no real known publish date and still fall back to hardcoded `"30/05/2026"` in the article template — don't fabricate individual dates for them; only set `updatedAt` going forward for genuinely new/edited posts.
- GA4 Measurement ID: `G-7SE02FHN49` (confirmed live and firing 2026-07-22). Because the site is a static export, `NEXT_PUBLIC_GA_ID` must be set as a GitHub Actions repo secret **and** referenced in the workflow's build step (`env: NEXT_PUBLIC_GA_ID: ${{ secrets.NEXT_PUBLIC_GA_ID }}`) — setting only the secret without the workflow `env:` line does nothing, since Next.js inlines `NEXT_PUBLIC_*` vars at build time.
- Product images: `.jpg` is canonical in `data/site.ts`, `.webp` siblings exist for all 6 and are now actually served via `<picture><source type="image/webp">` in `CardSet.tsx` / `san-pham/[slug]/page.tsx` (previously the `.webp` files existed on disk but nothing referenced them).
- GSC: property verified for `traduongnhan.shop`; sitemap re-read 2026-07-28, **32 URLs** discovered successfully, status "Thành công" — the +1 vs. the previous 31 is the new `/san-pham/` catalog page. GSC picks up sitemap changes within ~1 day of push in practice.
- There are several **empty, harmless leftover directories** under `app/`: `review/`, `review-tra/`, `giam-stress/`, `healthy-lifestyle/`, `kien-thuc-tra/`, `tra-ngu-ngon/`, and `review/tra-tam-sen-say-kho-giup-ngu-ngon-thanh-nhiet/`. Checked 2026-07-28: none contain a `page.tsx`, so none are real Next.js routes — they don't render, aren't linked anywhere, and aren't a live-site issue. Don't re-investigate these as a potential bug; they're just leftover empty folders from an earlier restructure.

## Sandbox/Tooling Gotchas (for Claude, not user-facing)
- `npm run build` hangs indefinitely in the Cowork sandbox because `next/font/google` tries to fetch `fonts.googleapis.com`, which is blocked by the sandbox's network allowlist. Use `node_modules/.bin/tsc --noEmit` (strict mode already on in `tsconfig.json`) to verify changes instead; the real build only needs to succeed on GitHub Actions (which has full network access).
- Direct `curl`/HTTP from bash to `traduongnhan.shop` is also blocked by the sandbox allowlist — use `mcp__workspace__web_fetch` or Claude-in-Chrome tools to check the live site instead.
- This repo's working copy sits on a mount with unusual git-lock permission behavior: `rm` on `.git/index.lock`, fresh loose objects, or `HEAD.lock` fails with "Operation not permitted", but `mv` on the same file succeeds. Workaround before any `git add`/`commit`/`status` that reports a stale lock: `mv .git/index.lock .git/index.lock.bak<N>` then retry immediately.
- `git config user.name`/`user.email` are not persisted in the sandbox — set them each session before committing (`Nguyễn Hữu Hùng` / `hungniwaco@gmail.com`, matching existing commit history).
- No GitHub push credentials exist in the sandbox — commit locally, then tell the user to `git push origin main` from their own machine.
- The working tree has large pre-existing CRLF line-ending drift across ~140 files unrelated to the website (the `agents/`, `commands/`, `skills/`, `workflows/` AI Agent Business Kit files at the repo root) — this shows as "modified" in `git status` but isn't a real change. Never `git add -A`/`git add .`; always stage explicit paths to avoid committing unrelated noise.
- Claude-in-Chrome's `javascript_tool` returns `[BLOCKED: Cookie/query string data]` if the executed script's *return value* contains a `?` (query string) or anything resembling cookie data — this happens even for harmless things like full resource URLs from `performance.getEntriesByType('resource')`. Workaround: strip query strings and only return the path (`r.name.split('.shop')[1].split('?')[0]`) rather than raw URLs; join arrays into a single string instead of returning objects, and keep the returned payload minimal. `read_network_requests` doesn't have this restriction but only captures requests made *after* the tool is first called on that tab, so navigate/reload after the first call to actually capture page-load resources (and note it may only pick up browser-extension noise, not the site's own requests, if the page was already fully loaded).

## Author & Business Identity (LOCKED, decided 2026-07-22)
- Real author name is **Nguyễn Hữu Hùng** — used as-is, with NO title/role/credential attached (user explicitly chose the "name only, no chức danh" option). Do not add job titles like "chuyên gia" or "biên tập viên" unless the user asks for one later.
- Applied in: article byline (`app/bai-viet/[slug]/page.tsx`, replaces old generic "Ban biên tập Trà Dưỡng Nhan"), `Article` JSON-LD `author` field (now `{"@type": "Person", "name": "Nguyễn Hữu Hùng"}`, publisher stays `Organization` "Trà Dưỡng Nhan"), and one mention on `app/ve-chung-toi/page.tsx`.
- **ATTP certification / business license: deliberately excluded, permanently.** User confirmed this is a pure affiliate site (doesn't manufacture or sell directly), so ATTP food-safety certification doesn't apply and must never be added or implied. Don't re-suggest this.
- Real social media URLs (for `Organization` schema `sameAs`) still not provided — still outstanding if the user has any.

## Performance Findings (2026-07-22, resolved)
- User ran PageSpeed Insights mobile: score 61, LCP 12.2s (very poor), FCP 4.3s, Speed Index 6.1s — but TBT only 30ms and CLS 0, so the bottleneck was NOT server/JS-execution (i.e. the old audit's "server in Brazil" theory looks wrong/irrelevant) — it was unoptimized images.
- Root cause found: `public/images/brand/logo.png` was 1254×1254 / 1.12MB but displayed at only ~76px (`loading="eager"` in header — almost certainly the LCP element); product photos were 1024×1024 sourced at 700KB-1MB each despite rendering in ~220px-tall cards.
- Fixed: resized logo to 300×300 (92KB), product images to 800×800 max + recompressed jpg/webp at quality 78 (each now 35-153KB, down from 150KB-1MB), favicon icons recompressed. Total weight of these assets dropped from ~4.7MB to ~1.2MB. Also fixed one WCAG contrast failure found in the same audit run: `.breadcrumb` text color `#69756a` was 4.34:1 on the cream background (fails AA's 4.5:1) — changed to `#4d5d4f` (6.3:1).
- User has not re-run PageSpeed after this fix yet — if asked to verify, have them re-run `pagespeed.web.dev` on mobile and expect a large jump in the Hiệu suất/Performance score and LCP metric.
- Still not fully addressed: "Sử dụng bộ nhớ đệm hiệu quả" (efficient cache lifetimes, ~1.9MB flagged) — GitHub Pages sets its own default `Cache-Control` headers on `public/` assets and there's no way to override them without fronting the site with a CDN like Cloudflare (this was the old audit's original suggestion, for a different stated reason). Don't re-diagnose this from scratch — it's a known GitHub Pages limitation, not a code bug.

## Performance Findings — Round 2 (2026-07-27, confirmed, mostly a hosting-limit dead end)
- User re-ran PageSpeed Insights mobile after the image fixes were live: Performance 61→66, LCP 12.2s→6.2s (~49% cut), Speed Index 6.1s→5.0s, TBT still 40ms, CLS still 0. Confirms the image fix was the correct diagnosis and had real impact — but LCP (6.2s) is still well above the "good" <2.5s threshold, and FCP is unchanged at 4.3s both before and after.
- FCP being identical before/after (despite LCP improving a lot) is the key signal: FCP isn't gated by image weight at all, so more image compression won't move it further. Likely gated by the render-blocking request chain (CSS + font files) plus GitHub Pages' TTFB/round-trip latency, which PageSpeed's throttled "Slow 4G" simulation exaggerates heavily.
- Verified via live `performance.getEntriesByType('resource')` in Chrome: the page loads a stylesheet (`/_next/static/css/*.css`, render-blocking) and font files. Two of the four woff2 font files only start fetching *after* the CSS resolves (a second round-trip), not from the initial `<link rel=preload>` set — this is a real extra hop in the critical path, though `font-display: swap` is already set so it shouldn't block first paint, just the eventual webfont swap.
- Conclusion: this is now a real, verified improvement, but further gains from code-only image/CSS work have diminishing returns. The remaining gap is dominated by GitHub Pages network/TTFB overhead under Lighthouse's simulated slow-4G conditions — the same platform limitation already noted in Round 1 for cache headers. The next real lever is infrastructure (Cloudflare or similar CDN in front of GitHub Pages), not more code changes. Real-world users on normal connections almost certainly see meaningfully faster loads than these lab numbers suggest.
- Don't re-run this same investigation from scratch in a future session — if the user shares another PageSpeed screenshot showing similar orange/needs-improvement Performance with unchanged FCP, this is expected and already diagnosed; only re-investigate if a *new* metric regresses or something qualitatively different shows up (e.g. CLS or TBT getting worse).

## Deadline Plan — 31/7/2026 (set 2026-07-27, tracked via Cowork TaskCreate #11-15)
User asked for all remaining site work done by **31/7/2026**. Status as of 2026-07-28:
- ✅ Done: removed 3 unverified homepage testimonials (fake names Lan/Minh/Thảo → honest value props), added `/san-pham/` product catalog page (nav + sitemap + homepage CTA), confirmed live via GSC (32 URLs).
- ⏳ Still pending (in priority order): (1) Pillar page "Cẩm nang toàn diện" at `/cam-nang-tra-duong-nhan-toan-dien` (~3500 words, the one real content gap left from `cluster-plan.json` — see below), (2) 5 per-category OG images, (3) Cloudflare CDN setup guide for the user (external, needs user's own account/DNS — flagged as the most time-risky item, should start ASAP not on the last day), (4) social media URLs into `Organization.sameAs` schema (blocked on user providing real links, skip if none), (5) final QA/build/report before the 31st.
- If resuming this plan in a new session, check the Cowork task list first (tasks #11-15) rather than re-deriving from scratch — it already reflects current status.

## Cluster Content Plan — verified against source 2026-07-27/28
Read the full `D:\Dropbox\...\cluster\cluster-plan.json` (not just the `.md` summary) to confirm exact status: of the 10 planned cluster posts + 1 pillar, **9 posts are done** (5 pre-existing + 4 new ones written this project), only the **Pillar page (P0, slug `cam-nang-tra-duong-nhan-toan-dien`) remains unwritten**. `C2-S4` ("uống lúc nào tốt nhất") is NOT missing — it was already covered by the existing post `uong-tra-duong-nhan-luc-nao-tot-nhat` and deliberately not duplicated. Don't re-check this cluster file again unless the user asks for genuinely new topics beyond the original 2026-07-20 plan.

## Marketing Deliverables Created (2026-07-28, chat-delivered, NOT in git repo)
These were generated as standalone files via `present_files` (delivered to the user's own downloads/outputs, outside this codebase) — they are not part of the site and won't be found by grepping the repo. If the user references them later ("bài Facebook đã viết", "kế hoạch 7 ngày marketing"), they mean these, not anything in `data/site.ts`:
- 7-day general launch plan (`ke-hoach-7-ngay-gioi-thieu-thuong-hieu.md`) — goal: traffic/nhận diện, budget assumed ~12tr VND (user had no fixed number).
- 5 Facebook posts (`5-bai-post-facebook.md`) — brand intro, beginner product, honest review, comparison, combo deals. Casual tone, real product names/prices/Shopee links, no fake urgency/claims.
- 7-day per-channel plan for Facebook + TikTok + YouTube Shorts (`ke-hoach-7-ngay-facebook-tiktok-youtube.md`) — YouTube is a brand-new channel (user confirmed no existing channel), Shorts-only, no ads on YouTube in week 1 (too early, 0 subscribers). Reuses the same 5 FB posts' content repurposed across the 3 channels.
- A keyword list for checking Google/Bing/AI-search visibility (given directly in chat, not a file) — organized by cluster (brand, kiến thức nền, hướng dẫn sử dụng, so sánh/mua hàng, pillar), with a note that AI search engines need natural-language question phrasing, not just keywords.
- Backlink-building strategy was explained in chat (informational only, no file) — key point relayed to user: brand mentions (even unlinked, esp. YouTube per Ahrefs data cited in the audit) correlate more strongly with AI citations than backlinks; site currently has 0 backlinks/mentions per the original audit; avoid link schemes/paid directories (Google penalty risk); realistic timeline 3-6+ months.

## Outstanding Items (as of 2026-07-28, don't re-derive — just pick up)
- Real social media URLs (Facebook/TikTok/Zalo...) if the user has any, for `Organization` schema `sameAs`.
- Consider Cloudflare (or similar) in front of GitHub Pages if the user wants to fix the "cache lifetime" PageSpeed diagnostic — GitHub Pages itself can't set custom cache headers. This is now also part of the 31/7 deadline plan above.
- Pillar page `cam-nang-tra-duong-nhan-toan-dien` — the only real remaining content gap (see Cluster Content Plan above).
- Per-category OG images (currently all pages share one default `public/images/og-default.jpg`).
- Confirmed 2026-07-28: local `HEAD` and `origin/main` are in sync at commit `ee14aa0`. User has been pushing promptly after each session (same-day, sometimes same-hour). Still always verify with `git fetch origin main && git log origin/main -1 --oneline` before assuming the remote is current, rather than trusting this note indefinitely.
- The user has asked "còn làm tiếp những gì" / "liệt kê việc còn làm" multiple times across sessions (2026-07-25, 2026-07-27 x2) and gotten essentially the same answer each time — this list is now stable. Don't re-derive it from scratch each time; just read this section, note anything genuinely resolved since, and present it. Only re-investigate if the user reports something new (an error, a metric regression, a new business decision).
- Session pattern observed: the user increasingly asks for **business/marketing deliverables** (7-day plans, FB posts, product lists, keyword lists) in addition to code work — always use `AskUserQuestion` for these before drafting if scope/budget/goal is genuinely unspecified (this worked well 2026-07-28: asked about product scope, goal, budget, channels before writing the first 7-day plan). The user is comfortable answering multiple rounds of clarifying questions when explicitly asked to.

## User Preferences (LOCKED)
- User wants direct execution without repeated confirmation.
- Default behavior: do all requested tasks end-to-end, then report results.
- Communication language: Vietnamese.
- Keep responses concise and practical.
- Comfortable following detailed manual step-by-step instructions for things Claude can't do itself (GitHub secrets, Google Search Console, GA4 dashboard) — give exact click-paths rather than vague pointers.
