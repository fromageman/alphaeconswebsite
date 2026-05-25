# Codex / Claude Code handoff prompt

Copy everything below the `---` and paste it into Codex (or Claude Code) inside
your VS Code workspace **after** you've added these project files to the repo.

---

# AlphaEcons — production deploy

I have a working static prototype of my marketing site for **AlphaEcons**, a
JC-level Economics tuition business in Singapore. I need you to port it to a
production stack and deploy it. Read `BUILD_NOTES.md` first for the full
design + content spec.

## What's in the repo

- `index.html` — landing page markup (sticky nav, hero, how-we-teach, syllabus,
  testimonials, hidden FAQ, sign-up section, footer)
- `styles.css` — all design tokens, components, responsive rules
- `wizard.jsx` — 9-step multi-step sign-up form, React via inline Babel
- `app.jsx` + `tweaks-panel.jsx` — **design-review only**, delete these
- `assets/logo-mark.png` — α tile, used in nav + footer
- `assets/alpha-glyph.png` — transparent α glyph mask
- `assets/logo-full.jpg` — original full-lockup logo (reference only)
- `BUILD_NOTES.md` — design tokens, content spec, form schema, brand promises

## Target stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** keep the existing `styles.css` (port the CSS variables 1:1 into
  `app/globals.css` — do NOT rewrite in Tailwind unless I ask)
- **Fonts:** `next/font/google` for Geist + Geist Mono
- **Form backend:** Supabase (Postgres) via the JS client, with a Next.js
  Route Handler at `app/api/signup/route.ts` doing server-side insert
- **Notifications:** on successful signup, also send a Telegram message to me
  via a bot token (env vars `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`)
- **Hosting:** Vercel
- **Analytics:** Vercel Web Analytics (free tier)

## Tasks

### 1. Scaffold the Next.js app

- Initialise `pnpm create next-app@latest` with App Router + TS + ESLint
- Strip the boilerplate hero/landing
- Copy `styles.css` content into `app/globals.css`, then import in
  `app/layout.tsx`
- Wire `next/font/google` for `Geist` (weights 300–700) + `Geist_Mono`
  (400, 500); apply the families via CSS variables (`--font-sans`,
  `--font-mono`) so the existing tokens work unchanged
- Move `assets/*` into `public/` and update all references
- Set up the metadata API in `app/layout.tsx`:
  - title, description (from BUILD_NOTES)
  - `themeColor` (light + dark)
  - Open Graph: title, description, url, type=website, og:image
    (generate via `app/opengraph-image.tsx` — navy bg, white α glyph, white
    "alphaecons" wordmark)
  - Twitter card `summary_large_image`

### 2. Port the landing page

- Translate `index.html` body into `app/page.tsx`. **Keep classnames identical**
  so `globals.css` still applies.
- For interactive bits (theme toggle, FAQ accordion, nav-scrolled state),
  create small Client Components — don't put `"use client"` on the whole page.
- Pre-paint script: keep the inline `<script>` in `app/layout.tsx`'s `<head>`
  that sets `data-theme` from `localStorage` / `prefers-color-scheme`. This
  must run before hydration to prevent FOUC.
- Delete `app.jsx` and `tweaks-panel.jsx` and their `<script>` tags.

### 3. Port the wizard to a real React component

- Convert `wizard.jsx` into `components/SignupWizard.tsx` (Client Component)
- Keep the schema, validation, keyboard behaviour, and success state identical
- Replace the `postMessage` submit with `fetch('/api/signup', { method: 'POST', body: JSON.stringify(values) })`
- Add a loading state on the final "Submit" button
- Show a friendly error if the API call fails (toast or inline)

### 4. Supabase setup

- Create a Supabase project. Add a `signups` table:
  ```sql
  create table public.signups (
    id           uuid primary key default gen_random_uuid(),
    created_at   timestamptz not null default now(),
    role         text not null check (role in ('Student','Sibling','Parent')),
    full_name    text not null,
    email        text not null,
    phone        text not null,
    channel      text not null check (channel in ('Telegram','WhatsApp')),
    year         text not null check (year in ('JC1','JC2','JC3','Sec 4','Others')),
    school       text not null,
    subject      text not null check (subject in ('H1 Economics','H2 Economics')),
    source       text not null,
    user_agent   text,
    ip_hash      text  -- sha256 of IP+salt, for soft rate-limiting only
  );

  alter table public.signups enable row level security;
  -- No client-side access — only the server (service role) writes.
  ```
- Use the **service role key** server-side only — never expose to the client.
- Env vars (add to `.env.local` + Vercel project):
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `TELEGRAM_BOT_TOKEN`
  - `TELEGRAM_CHAT_ID`
  - `IP_HASH_SALT` (random string)

### 5. API route — `app/api/signup/route.ts`

- POST handler. Parse + validate the body against the same schema as the
  client (use Zod). Mirror the client-side validators.
- Honeypot: accept an optional `website` field; if non-empty, silently 200.
- Rate-limit by hashed IP: reject if same IP has >3 submissions in the last
  hour. Store the hash, not the raw IP.
- Insert into `signups` via Supabase service-role client.
- Fire-and-forget Telegram notification:
  ```
  https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage
  ```
  with a tidy summary (role · name · channel · year · school · subject ·
  source). Don't fail the request if Telegram fails — just log.
- Return `{ ok: true }` on success. Never echo the payload back.

### 6. Polish

- Run `pnpm dlx @lhci/cli@latest autorun` and address any easy wins
- Verify Lighthouse mobile ≥ 95 across the board
- `next/image` for the logo (decode async, no layout shift)
- Add `app/sitemap.ts` + `app/robots.ts`
- Add `app/privacy/page.tsx` and `app/terms/page.tsx` — Singapore PDPA-compliant
  placeholder copy I can fill in
- Wire footer links accordingly

### 7. Deploy

- Push to a fresh GitHub repo
- Connect to Vercel; add env vars; deploy
- Connect the custom domain (I'll provide; assume DNS is configured to
  Vercel's recommended A/CNAME records)
- Enable Vercel Web Analytics
- Smoke-test the form end-to-end on the deployed URL: submit a fake entry,
  verify it lands in Supabase, verify the Telegram message arrives.

## Acceptance criteria

- ✅ Pixel-parity with the prototype on desktop + mobile, light + dark
- ✅ Form submission writes to Supabase AND pings my Telegram
- ✅ No `"use client"` on the root page; only on the interactive islands
- ✅ Pre-paint theme script runs before hydration (no FOUC)
- ✅ Lighthouse mobile Performance ≥ 90, Accessibility ≥ 95, Best Practices = 100,
  SEO = 100
- ✅ Honeypot + IP-hash rate-limit working
- ✅ No env vars or service keys leaked client-side
- ✅ Deployed on Vercel, attached to the custom domain

## Things to flag, not silently change

- Anything where the prototype's copy seems off or stale
- Any place the existing CSS struggles to port cleanly (don't rewrite — flag it)
- If Supabase pricing tier or rate-limit quotas might not fit, surface it
- Anything about Singapore PDPA / consent banners I should think about

When done, give me a one-page summary: deployed URL, Supabase project ID,
Telegram bot username, and the exact env vars I'll need in Vercel.
