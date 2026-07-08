# ScanPass — Free ATS Resume Checker

A focused, single-purpose tool: paste a resume and a job description, get an ATS
compatibility score, the exact keywords you're missing, and specific formatting
fixes. No signup required; optional accounts just save scan history.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase**.

---

## 1. Why this scope

The brief said "solve one user problem" — so the product does exactly one thing:
score a resume against a specific job posting the way an Applicant Tracking
System would, and say precisely what to fix. Everything else (auth, history,
ads, affiliate links, blog content) supports that one job rather than
competing with it.

## 2. Architecture

```
src/
  app/
    page.tsx                 Landing page + the tool itself (SEO'd for "ats resume checker")
    layout.tsx                Root layout: fonts, metadata, AdSense loader
    sitemap.ts / robots.ts     Auto-generated SEO files
    api/
      analyze/route.ts         POST: parses resume (pdf/docx/txt), runs scoring, returns result
      history/route.ts         GET/POST: optional scan history (requires auth)
    auth/callback/route.ts     Supabase magic-link callback
    dashboard/page.tsx         Scan history (auth-gated)
    blog/*/page.tsx            Long-tail SEO content targeting specific search queries
  components/                 UI: AnalyzerForm (the core interactive tool), ScoreDial,
                               CheckRow, KeywordPills, AuthWidget, AdSlot, AffiliateSection
  lib/
    ats/
      scoring.ts               Pure, dependency-free scoring engine (unit tested)
      parser.ts                File → plain text extraction (pdf-parse / mammoth)
      types.ts, stopwords.ts
    supabase/client.ts          Browser Supabase client
    supabase/server.ts          Server Supabase client (Route Handlers, Server Components)
middleware.ts                  Refreshes Supabase auth session cookies
supabase/schema.sql             DB schema + row-level security policies
tests/scoring.test.ts           Vitest unit tests for the scoring engine
```

**Design decision — scoring runs server-side, in-memory, with no LLM call.**
The engine (`lib/ats/scoring.ts`) is deterministic, fast, free to run, and
testable: keyword extraction (unigrams + bigrams from the job description),
matched/missing terms, and structural checks (section headers, contact info,
bullet usage, date formatting, layout artifacts, resume length). No resume
text is persisted — only the score summary, and only if the user is signed
in.

## 3. Local setup

```bash
npm install
cp .env.example .env.local   # fill in values — see below; Supabase/AdSense are optional
npm run dev                  # http://localhost:3000
npm test                     # run the scoring engine unit tests
npm run build                # production build
```

Requires Node 18.17+.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Used in metadata, sitemap, and canonical URLs |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Enables sign-in + scan history |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Enables sign-in + scan history |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Optional | Activates AdSense units; placeholders render without it |

The app is **fully functional with zero env vars** — auth and ads are
additive, not required. This is a deliberate default: the core tool should
never be gated.

## 4. Supabase setup (optional — for sign-in & scan history)

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/schema.sql`. It creates a `scans` table
   with row-level security so users can only read/write their own rows, and
   deliberately does **not** store resume or job-description text — only the
   score breakdown.
3. In **Authentication → URL Configuration**, add
   `https://your-domain.com/auth/callback` (and `http://localhost:3000/auth/callback`
   for local dev) as a redirect URL.
4. Authentication uses **magic links** (`signInWithOtp`) — no password flow to
   build or secure. Copy the Project URL and anon public key into your env vars.

## 5. Deployment (Vercel)

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com), **New Project → Import** the repo.
3. Framework preset: Next.js (auto-detected). No build command changes needed.
4. Add the environment variables from §3 in **Project Settings → Environment
   Variables** (set `NEXT_PUBLIC_SITE_URL` to your real production domain).
5. Deploy. Vercel builds and serves the app, including the API routes as
   serverless functions.
6. Point your custom domain at the Vercel project (**Settings → Domains**),
   and update `NEXT_PUBLIC_SITE_URL` to match.

### Submitting the sitemap

`app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and
`/robots.txt` automatically at build time — nothing to maintain by hand as
you add blog pages, beyond adding the new route to the `routes` array in
`sitemap.ts`.

1. Go to [Google Search Console](https://search.google.com/search-console),
   add your domain (DNS or HTML-file verification).
2. **Sitemaps → Add a new sitemap** → submit `sitemap.xml`.
3. Repeat in [Bing Webmaster Tools](https://www.bing.com/webmasters) if you
   want Bing/Copilot coverage too.

## 6. SEO strategy (long-tail, evergreen)

The homepage targets the head term ("ats resume checker") plus its natural
long-tail variants via on-page copy, metadata, and an FAQ section marked up
with `FAQPage` JSON-LD (`app/page.tsx`) — this is what earns rich-result
snippets in Google.

Three supporting articles under `/blog` each target a distinct, low-competition
long-tail query and funnel back to the tool:

- `/blog/how-ats-resume-screening-works` → "how does ats resume screening work"
- `/blog/ats-friendly-resume-format` → "ats friendly resume format"
- `/blog/resume-keywords-from-job-description` → "how to find resume keywords from job description"

**To extend this**, do real keyword research (Google Keyword Planner, Ahrefs,
or even Google's autocomplete/"People also ask") before writing new pages —
the pattern to replicate is: one page, one specific query, real actionable
content, a clear link back to `/#tool`. Avoid duplicating the tool's own
functionality in article form; articles should explain the *why*, the tool
delivers the *what*.

## 7. Monetization

**AdSense** — `components/AdSlot.tsx` wraps `<ins class="adsbygoogle">` units
and renders a labeled placeholder until `NEXT_PUBLIC_ADSENSE_CLIENT_ID` is
set, so you can preview layout before approval. After Google approves your
site:
1. Set `NEXT_PUBLIC_ADSENSE_CLIENT_ID` (e.g. `ca-pub-1234567890123456`).
2. Replace the contents of `public/ads.txt` with the line AdSense gives you.
3. Replace the placeholder `slotId` values in `page.tsx` / blog pages with
   real ad unit IDs from your AdSense dashboard.

**Affiliate links** — `components/AffiliateSection.tsx` is a disclosed
recommendation block placed *after* the free tool delivers value (resume
templates, cover-letter tools, LinkedIn review services are reasonable
starting categories). Replace the placeholder `href="#"` values with your
real affiliate links and keep the disclosure text — the FTC requires clear
disclosure of paid/affiliate relationships, and `rel="sponsored"` is Google's
recommended attribute for paid links.

Both are intentionally placed to not block or precede the core tool — ads and
affiliate content should never come before someone gets their score.

## 8. Testing

```bash
npm test
```

`tests/scoring.test.ts` covers the scoring engine directly: keyword matching,
score bounds, contact-info detection, section detection, bullet-point
scoring, and short-resume flagging. The engine is pure (no I/O), so it's fast
and deterministic to test. Extend this file first when you tune the scoring
weights in `lib/ats/scoring.ts`.

## 9. Promotion checklist (post-launch)

- [ ] Submit sitemap to Google Search Console + Bing Webmaster Tools
- [ ] Verify `Open Graph` / Twitter card previews render (test with
      [opengraph.xyz](https://www.opengraph.xyz/))
- [ ] Post on r/resumes, r/jobs, r/careerguidance where genuinely useful
      (tool-first, not promotional — link when someone asks the underlying
      question, not as a standalone post)
- [ ] Answer 3–5 related questions on Quora / relevant subreddits linking
      back naturally
- [ ] List on relevant tool directories (There's An AI For That, Product Hunt,
      free-tool listicles)
- [ ] Monitor Search Console weekly for which queries are actually landing
      people on the site, and write follow-up `/blog` pages targeting the
      ones with impressions but low click-through

## 10. Known limitations / next steps

- Scanned/image-only PDFs have no extractable text — the tool tells the user
  to paste text instead rather than silently failing.
- Keyword extraction is frequency-based (unigrams + bigrams), not a full NLP
  pipeline — it's deliberately simple, fast, and free to run. A future
  iteration could add a synonym map (e.g. "JS" ↔ "JavaScript") for better
  recall.
- No rate limiting on `/api/analyze` yet — for production traffic at scale,
  add IP-based rate limiting (e.g. Vercel's built-in or `@upstash/ratelimit`).
