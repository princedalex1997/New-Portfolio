# Portfolio Audit

> **Status:** All findings below are resolved. Each row has a `Status` column. Full details of changes, verification results, and remaining user actions are in [`CHANGES.md`](./CHANGES.md).

**Important correction:** This repository is **not a Next.js project**. It is a **Vite + React 19 + Tailwind CSS 4 + TypeScript 6** SPA (single-page application). There is no `app/` or `pages/` directory; source lives in `src/`. The router installed is `react-router-dom` but it is **not used** in code (the site is one long scrolling page). All findings below reflect the actual stack (Vite, React 19, Tailwind 4), not Next.js.

## Versions confirmed (from package.json at audit time)
- React 19.2.5, react-dom 19.2.5
- Vite 8.0.10
- Tailwind CSS 4.2.4, @tailwindcss/postcss
- TypeScript 6.0.2
- framer-motion 12.38.0 **and** motion 12.38.0 (both installed — duplicate)
- @react-three/fiber 9.6.1, @react-three/drei 10.7.7, three 0.184.0
- gsap 3.15.0, lenis 1.3.23, @emailjs/browser 4.4.1
- react-router-dom 7.14.2 (installed, unused)
- Package manager: npm (package-lock.json)

## Build/lint/type-check results (confirmed by running)

| Command | Result at audit | Status |
|---|---|---|
| `npm install` | Synced package-lock.json (was out of sync) | **Fixed** — lockfile in sync, verified with clean installs |
| `npx eslint src` | **7 errors, 1 warning** (see below) | **Fixed** — 0 errors, 0 warnings |
| `npx tsc -b` | **Passes** (no errors) | **Fixed** — passes cleanly |
| `npm run build` | **Passes**, but chunk `index-BQKDCRUJ.js` = **1,586 kB** (gzip 475 kB), far over the 500 kB warning limit. browserslist data is 8 months old. | **Fixed** — main JS 249 kB (gzip 78.5 kB), lazy CSS-3D chunk 0.62 kB, no chunk > 500 kB, no warning |

### Lint errors (confirmed by running `npx eslint src`)

1. `src/components/Contact.tsx:25` — `handleSubmitForm = (e: any)` uses `any`. Severity: **medium**. Fix: type the event as `React.FormEvent<HTMLFormElement>`. **Status: Fixed** — typed `ChangeEvent` / `FormEvent<HTMLFormElement>`.
2. `src/components/Flexiapps.tsx:14` — exports the `projects` constant from the same file as a component, breaking React Fast Refresh. Severity: **medium**. Fix: move `projects` to `src/lib/projects.ts`. **Status: Fixed** — data moved to `src/lib/experience.ts`; `Flexiapps.tsx` only exports the component.
3. `src/components/Skills.tsx:79` — `SectionTitle` component declared inside `Skills` body and rendered 3 times (Frontend/Backend/Database). "Cannot create components during render" — state resets on every render. Severity: **medium**. Fix: hoist `SectionTitle` and `TechItem` to module scope. **Status: Fixed** — `Skills.tsx` rewritten with module-scope data and no render-time components.
4. `src/components/TechCloud.tsx:12` — `const group = useRef<any>(null)` uses `any`. Severity: **low**. Fix: type as `React.RefObject<Group>`. **Status: Fixed** — WebGL cloud replaced with a CSS 3D version; no `useRef<any>` remains.
5. `src/components/TechCloud.tsx:33` — `useMemo` dependency `skills` is an outer-scope value (unnecessary dependency). Severity: **low**. Fix: remove `skills` from the dependency array. **Status: Fixed** — component rewritten without `useMemo`.
6. `src/components/TechCloud.tsx:67` — `useEffect(() => setMounted(true), [])` calls setState synchronously in an effect (cascading render). Severity: **low**. Fix: just render the Canvas unconditionally or gate on a ref. **Status: Fixed** — lazy loading now uses `React.lazy` + `IntersectionObserver` (`useInViewport`), no mounted state.

## Findings inferred from reading the code

### Critical

| File:Line | Problem | Severity | Fix | Status |
|---|---|---|---|---|
| `src/components/Contact.tsx:41-46` | EmailJS service ID, template ID, and public key hardcoded in client code. | **critical** | Move to `.env` (Vite env vars prefixed `VITE_`) and read via `import.meta.env`. Never commit real credentials; document the vars. | **Fixed (code)** — read from `VITE_EMAILJS_*`; `.env` gitignored; `.env.example` + `src/vite-env.d.ts` added; form shows a friendly error if unset. **Waiting on user:** set vars on the host, restrict EmailJS domains, enable spam protection (see `CHANGES.md`). |
| `src/components/App.tsx` | Lenis `requestAnimationFrame` loop runs continuously for the life of the page; no `prefers-reduced-motion` guard. | **high** | Respect `prefers-reduced-motion`; cancel RAF on unmount (cleanup already exists — keep it). | **Fixed** — RAF id is tracked and cancelled on unmount; loop pauses when tab hidden; Lenis is not started at all under `prefers-reduced-motion: reduce`. |

### High

| File:Line | Problem | Severity | Fix | Status |
|---|---|---|---|---|
| `src/components/ProjectsGallery.tsx:20` | `h-[500vh]` sticky scroll-jacking section with `w-[85vw]` cards. Breaks on mobile, traps keyboard/scroll, causes layout shift, terrible accessibility. | **high** | Replace with a normal responsive project grid (cards stack on mobile, 2-3 cols on desktop). Keep `ProjectDetails` component. | **Fixed** — replaced with a responsive 1 / 2 / 3-column grid; `ProjectDetails` kept and restyled. |
| Build output | `index-BQKDCRUJ.js` = 1,586 kB unminified (475 kB gzip) — one giant bundle; no code splitting. | **high** | Dynamically import heavy 3D/animation parts (`TechCloud`, `Hero` canvas, `SplashCursor`) so they load only where used. | **Fixed** — heavy WebGL/animation libraries removed; `TechCloudScene` lazy-loaded via `React.lazy`/`Suspense`. Final main bundle 249 kB (78.5 kB gzip); no chunk > 500 kB. |
| `src/components/Hero.tsx:114-131` | `BackgroundCanvas` Three.js canvas always rendered (even off-screen), `frameloop="demand"` but still mounts WebGL context. | **medium** | Lazy-load with dynamic import; only mount when in viewport. | **Fixed** — canvas contained only lights/environment (no meshes); removed entirely along with `@react-three/fiber`, `@react-three/drei`, and `three`. |
| `src/components/TechCloud.tsx` | Three.js `Canvas` + `useFrame` runs every frame unconditionally; `TrackballControls` pointer events. | **medium** | Lazy-load; gate behind `mounted` is already there but setState-in-effect is the issue (see lint). | **Fixed** — replaced with a CSS 3D rotating cloud (lazy-loaded chunk, 0.62 kB); animates only when in viewport and tab visible; static under reduced motion. |
| `src/components/hooks/useCanvasCursor.tsx` + `CanvasCursor.tsx` | Canvas cursor effect runs `requestAnimationFrame` + mousemove/touchmove listeners on every page. Heavy, unused by App (Flexiapps uses it but it's a custom cursor that fights the real cursor). | **medium** | Remove from the main path or make it opt-in behind a toggle; respect reduced motion. | **Fixed** — confirmed it was only used by `Flexiapps`; removed the component and hook when `Flexiapps` was redesigned. |
| `src/components/UI/ScrollReveal.jsx` | GSAP ScrollTrigger with `scrub: true` — continuous rAF-bound updates; `scrollContainerRef` optional. | **medium** | Replace with CSS `scroll-driven animations` (IntersectionObserver) or Framer Motion `whileInView`; keep gsap cleanup (already correct via `ctx.revert`). | **Fixed** — removed ScrollReveal; the redesigned page uses one CSS hero reveal, no scroll-driven JS. `gsap` uninstalled. |

### Medium

| File:Line | Problem | Severity | Fix | Status |
|---|---|---|---|---|
| `src/components/Skills.tsx` | `key={idx}` on tech lists; lists are not keyed by stable id. | **medium** | Key by `tech.name`. | **Fixed** — keyed by `tech.name` (and `group.title`). |
| `src/components/Contact.tsx:31,49,54` | Form uses `alert()` for validation success/failure — fails silently for UX (no inline errors, no accessible status). | **medium** | Add inline error/success messages bound to `aria-live` region; keep `alert` as fallback only. | **Fixed** — all `alert()` calls removed; inline field errors with `aria-invalid`/`aria-describedby`, status in `aria-live="polite"` region, sending/success/error states. |
| `src/components/Contact.tsx:25` | `e: any` (also lint error above). | **medium** | Properly type event. | **Fixed** — typed events, form state, errors, and status union. |
| `src/components/Flexiapps.tsx:14` | `projects` exported from component file (also lint error). | **medium** | Move to lib. | **Fixed** — moved to `src/lib/experience.ts`. |
| `src/components/App.tsx:47-49` | `{!isInView && <Connections />}` conditionally removes a fixed social sidebar from the DOM based on intersection — can cause layout shift and focus loss. | **medium** | Render `<Connections />` always (it's fixed-position, small). | **Fixed** — `Connections` removed; all real social/contact links are now always rendered in the Hero and Contact footer (and Experience cards), no intersection-based mounting. |
| `src/components/Hero.tsx:175` | `TypeAnimation sequence` repeats `Infinity` — accessibility: moving text can be distracting; no reduced-motion respect. | **medium** | Respect `prefers-reduced-motion` (stop repeating / reduce speed). | **Fixed** — roles render as static text under `prefers-reduced-motion: reduce`; global CSS also disables animations/transitions. |
| `src/lib/ProjectDatas.js` | `.js` file in a TypeScript project; `allowJs: true` masks it. Duplicate `src` Unsplash URLs used as placeholders for several projects instead of real screenshots. | **medium** | Rename to `.ts`/`.tsx`; use the real local `assets/pro/*.png` images that already exist (erp, dash, head, sch, chat, buspark). | **Fixed** — converted to `src/lib/projects.ts` with a `Project` type; placeholder Unsplash URLs removed, local screenshots used; `allowJs` removed from `tsconfig.app.json`. **Waiting on user:** confirm inferred screenshot mapping (see `CHANGES.md`). |
| Assets | `buspark.png` 3.6 MB, `sup.png` 1.8 MB, `chat.png`/`dash.png`/`erp.png` ~1.0–1.25 MB, `head.png` 850 KB — unoptimized, served at full resolution. | **high** | Resize/compress project images (target <200 KB each) and use `next/image`-equivalent: Vite asset handling with explicit `width`/`height` and CSS `object-fit`, plus `loading="lazy"`. | **Fixed** — all project/experience images converted to 1100–1200 px-wide JPEGs, each 110–178 KB (all < 200 KB); AVIF images 18–29 KB; original PNGs removed. |
| `src/index.css` | Hides scrollbars entirely (`::-webkit-scrollbar { width: 0 }`) — removes scrollbar for keyboard/mouse users; `overflow-x-hidden` on body can mask horizontal overflow. | **medium** | Keep a thin styled scrollbar; rely on layout rather than hiding overflow. | **Fixed** — thin visible styled scrollbar (`scrollbar-width` + `::-webkit-scrollbar` 10 px); `overflow-x-hidden` removed; verified no horizontal overflow at 360/768/1024/1440 px. |
| `src/components/About.tsx:56` | "Gradient blob" (`blur-[140px] rounded-full`) — generic template styling the redesign should remove. | **medium** | Remove generic blobs; use defined design tokens. | **Fixed** — blur blobs removed; About rebuilt with hairline rules and accent squares. |
| `src/components/Skills.tsx:101-104` | Background blur blobs (`blur-[120px]`) — same generic styling. | **medium** | Remove. | **Fixed** — removed; Skills rebuilt as a hairline grid. |
| No `next/image` equivalent | Vite project uses plain `<img>`/`motion.img` with no optimized sizes or `sizes` attribute. | **medium** | Add width/height and lazy loading; serve correctly sized images. | **Fixed** — explicit `width`/`height`, `loading="lazy"`, `decoding="async"`, `object-cover` on content images; decorative About images marked `alt=""`/`aria-hidden`. |
| `public/` | `pf.png` 126 KB used as favicon — oversized for an icon. | **low** | Use `favicon.svg` (already present) as the icon; keep `pf.png` only if needed elsewhere. | **Fixed (with correction)** — existing `favicon.svg` was the Vite default purple-bolt icon and was deleted; a small new brand SVG (`public/favicon.svg`, 387 B) was added, `pf.png` removed, and a 1200×630 OG image added. |

### Low

| File:Line | Problem | Severity | Fix | Status |
|---|---|---|---|---|
| `src/components/TechCloud.tsx:32` | `useMemo` unnecessary dependency warning. | **low** | Remove `skills` from deps. | **Fixed** — component rewritten, no `useMemo`. |
| `src/components/TechCloud.tsx:67` | setState-in-effect (lint). | **low** | See above. | **Fixed** — component rewritten, no mounted state. |
| `src/components/App.css` | `App.css` is never imported anywhere (dead file). | **low** | Delete or import it. | **Fixed** — deleted. |
| `src/components/UI/TextPressure.jsx`, `RotatingText.jsx`, `SplashCursor.jsx` | Heavy animation components imported nowhere in `App.tsx` (dead code). `SplashCursor` is a full WebGL fluid simulation. | **medium** | Delete unused files or keep only if used in redesign. | **Fixed** — deleted (also removed unused `UI/Testing.tsx` copy and unused components after redesign). |
| Dependencies | `motion` (duplicate of framer-motion), `clsx`, `tailwind-merge`, `react-router-dom` (unused) installed but not used in `src/`. | **medium** | Remove unused deps after confirming via build. | **Fixed** — uninstalled `motion`, `clsx`, `tailwind-merge`, `react-router-dom`; also removed `framer-motion`, `gsap`, `react-icons`, `three`, `@react-three/fiber`, `@react-three/drei`, `@fontsource/*` once no longer imported (fonts copied to `public/fonts`). Remaining deps all used. |
| `src/lib/Testing.tsx` | Duplicate `ProjectDetails` copy, unused. | **low** | Delete. | **Fixed** — deleted. |
| `.history/` | Backup copies of source files litter the repo (lint reads them). | **low** | Add `.history/` to `.gitignore` and remove from working tree. | **Fixed** — deleted and gitignored. |
| SEO (`index.html`) | No `<meta name="description">`, no Open Graph tags, no `og:image`, no sitemap, no `robots.txt`. | **medium** | Add description + OG meta; add `robots.txt` and `sitemap.xml` to `public/`. | **Fixed** — title, description, canonical, robots, Open Graph, Twitter card, `og-image.png` (1200×630), JSON-LD Person, `public/robots.txt`, `public/sitemap.xml` added. **Waiting on user:** confirm the live domain (used README URL `https://princedalexander.vercel.app/`). |
| Favicon | `index.html` points to `/pf.png` (PNG, 126 KB) instead of the SVG favicon. | **low** | Point to `/favicon.svg`. | **Fixed (with correction)** — points to new `/favicon.svg`; the old SVG was Vite's default and was deleted (not used). |
| Accessibility | No skip link, no explicit focus-visible beyond `.counter`, no `prefers-reduced-motion` handling anywhere, `target="_blank"` links mostly have `rel="noopener noreferrer"` (good). | **medium** | Add skip link, focus styles, reduced-motion media query. | **Fixed** — skip link to `#main`, global `:focus-visible` accent outline, `prefers-reduced-motion` CSS + JS hooks, labelled form fields, `aria-live` status, `<noscript>` fallback with contact links. Lighthouse Accessibility 100. |
| Responsive | `ProjectsGallery` `h-[500vh]` / `w-[85vw]` cards will horizontally scroll or overflow at 360–768 px. `About`, `Skills`, `Hero` use `min-h-screen` which is tall on small devices. | **medium** | Test at 360, 768, 1024, 1440; ensure no horizontal scroll; use fluid min-heights. | **Fixed** — tested in headless Chrome at 360/768/1024/1440 px: `scrollWidth <= innerWidth`, zero offenders. Hero uses `min-h-svh`; About/Skills use section padding; projects grid stacks on mobile. |

### Confirmed-by-running vs inferred
- **Confirmed (ran):** lint errors (Contact `any`, Flexiapps export, Skills render-time components, TechCloud `any`/useMemo/setState-in-effect), `tsc -b` passes, build passes with 1.58 MB chunk warning, `npm install` synced lockfile.
- **Inferred (read):** hardcoded EmailJS credentials, dead code (`SplashCursor`, `TextPressure`, `RotatingText`, `App.css`, `Testing.tsx`), unused deps, unoptimized images, missing SEO, missing reduced motion, scroll-jacking ProjectsGallery, continuous Lenis/GSAP/canvas rAF loops, `.history/` clutter.
- **Verified before deleting/removing:** every "unused" item was searched for imports; `CanvasCursor` was in use by `Flexiapps` (not dead) and was removed only together with the Flexiapps redesign; `gsap` was in use by `ScrollReveal`; `motion` was not imported anywhere (only `framer-motion` was); `favicon.svg` was the Vite default icon.

---

## Summary & Design Plan (approved and implemented)

**What this is:** A one-page portfolio for Prince D Alex (frontend / MERN stack developer, ~3 years experience, Bangalore). Real content kept: name, headline, roles, the 6 projects, the 4 Flexiapps experience cards, the tech lists, social links, resume link, email, phone.

**Design direction (implemented):**
- **Colors:** Deep near-black background (`#020617`), a single accent — electric cyan (`#22d3ee`) — used sparingly as a precise accent. Text in near-white/slate. No gradient blobs, no identical rounded cards everywhere. One visual motif: a thin 1px "technical drawing" grid/hairline rule system with sharp corners and small sharp accent squares.
- **Fonts:** Self-hosted **Krona One** (headlines) paired with **Inter** (body), files in `public/fonts/`, preloaded in `index.html`, defined as tokens in `@theme` (no `next/font` — this is Vite).
- **Layout:** Single column on mobile; hero states who/what/where (GitHub/LinkedIn/resume) immediately. Projects are the focus — responsive grid with real local screenshots, tech tags, live/GitHub links. About, Skills, Experience, Tech Arsenal and Contact follow.
- **Animation:** One hero reveal on load (transform + opacity only) plus quiet hover/focus feedback. No fade-in on every section. `prefers-reduced-motion` disables Lenis, typing loop, hero reveal, CSS transitions and 3D rotation. Content survives without animation/JS via `<noscript>` fallback.

**Phase 2 plan (executed on branch `fix/audit`):** Fixed critical/high first (EmailJS env vars, ProjectsGallery replacement, bundle code-splitting, lazy 3D, remove heavy unused canvas effects), then medium/low, redesign, animation/a11y/SEO, and final verification. See git history and `CHANGES.md`.
