# Portfolio Audit

**Important correction:** This repository is **not a Next.js project**. It is a **Vite + React 19 + Tailwind CSS 4 + TypeScript 6** SPA (single-page application). There is no `app/` or `pages/` directory; source lives in `src/`. The router installed is `react-router-dom` but it is **not used** in code (the site is one long scrolling page). All findings below reflect the actual stack (Vite, React 19, Tailwind 4), not Next.js.

## Versions confirmed (from package.json)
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

| Command | Result |
|---|---|
| `npm install` | Synced package-lock.json (was out of sync) |
| `npx eslint src` | **7 errors, 1 warning** (see below) |
| `npx tsc -b` | **Passes** (no errors) |
| `npm run build` | **Passes**, but chunk `index-BQKDCRUJ.js` = **1,586 kB** (gzip 475 kB), far over the 500 kB warning limit. browserslist data is 8 months old. |

### Lint errors (confirmed by running `npx eslint src`)

1. `src/components/Contact.tsx:25` — `handleSubmitForm = (e: any)` uses `any`. Severity: **medium**. Fix: type the event as `React.FormEvent<HTMLFormElement>`.
2. `src/components/Flexiapps.tsx:14` — exports the `projects` constant from the same file as a component, breaking React Fast Refresh. Severity: **medium**. Fix: move `projects` to `src/lib/projects.ts`.
3. `src/components/Skills.tsx:79` — `SectionTitle` component declared inside `Skills` body and rendered 3 times (Frontend/Backend/Database). "Cannot create components during render" — state resets on every render. Severity: **medium**. Fix: hoist `SectionTitle` and `TechItem` to module scope.
4. `src/components/TechCloud.tsx:12` — `const group = useRef<any>(null)` uses `any`. Severity: **low**. Fix: type as `React.RefObject<Group>`.
5. `src/components/TechCloud.tsx:33` — `useMemo` dependency `skills` is an outer-scope value (unnecessary dependency). Severity: **low**. Fix: remove `skills` from the dependency array.
6. `src/components/TechCloud.tsx:67` — `useEffect(() => setMounted(true), [])` calls setState synchronously in an effect (cascading render). Severity: **low**. Fix: just render the Canvas unconditionally or gate on a ref.

## Findings inferred from reading the code

### Critical

| File:Line | Problem | Severity | Fix |
|---|---|---|---|
| `src/components/Contact.tsx:41-46` | EmailJS service ID, template ID, and public key hardcoded in client code. | **critical** | Move to `.env` (Vite env vars prefixed `VITE_`) and read via `import.meta.env`. Never commit real credentials; document the vars. |
| `src/components/App.tsx` | Lenis `requestAnimationFrame` loop runs continuously for the life of the page; no `prefers-reduced-motion` guard. | **high** | Respect `prefers-reduced-motion`; cancel RAF on unmount (cleanup already exists — keep it). |

### High

| File:Line | Problem | Severity | Fix |
|---|---|---|---|
| `src/components/ProjectsGallery.tsx:20` | `h-[500vh]` sticky scroll-jacking section with `w-[85vw]` cards. Breaks on mobile, traps keyboard/scroll, causes layout shift, terrible accessibility. | **high** | Replace with a normal responsive project grid (cards stack on mobile, 2-3 cols on desktop). Keep `ProjectDetails` component. |
| Build output | `index-BQKDCRUJ.js` = 1,586 kB unminified (475 kB gzip) — one giant bundle; no code splitting. | **high** | Dynamically import heavy 3D/animation parts (`TechCloud`, `Hero` canvas, `SplashCursor`) so they load only where used. |
| `src/components/Hero.tsx:114-131` | `BackgroundCanvas` Three.js canvas always rendered (even off-screen), `frameloop="demand"` but still mounts WebGL context. | **medium** | Lazy-load with dynamic import; only mount when in viewport. |
| `src/components/TechCloud.tsx` | Three.js `Canvas` + `useFrame` runs every frame unconditionally; `TrackballControls` pointer events. | **medium** | Lazy-load; gate behind `mounted` is already there but setState-in-effect is the issue (see lint). |
| `src/components/hooks/useCanvasCursor.tsx` + `CanvasCursor.tsx` | Canvas cursor effect runs `requestAnimationFrame` + mousemove/touchmove listeners on every page. Heavy, unused by App (Flexiapps uses it but it's a custom cursor that fights the real cursor). | **medium** | Remove from the main path or make it opt-in behind a toggle; respect reduced motion. |
| `src/components/UI/ScrollReveal.jsx` | GSAP ScrollTrigger with `scrub: true` — continuous rAF-bound updates; `scrollContainerRef` optional. | **medium** | Replace with CSS `scroll-driven animations` (IntersectionObserver) or Framer Motion `whileInView`; keep gsap cleanup (already correct via `ctx.revert`). |

### Medium

| File:Line | Problem | Severity | Fix |
|---|---|---|---|
| `src/components/Skills.tsx` | `key={idx}` on tech lists; lists are not keyed by stable id. | **medium** | Key by `tech.name`. |
| `src/components/Contact.tsx:31,49,54` | Form uses `alert()` for validation success/failure — fails silently for UX (no inline errors, no accessible status). | **medium** | Add inline error/success messages bound to `aria-live` region; keep `alert` as fallback only. |
| `src/components/Contact.tsx:25` | `e: any` (also lint error above). | **medium** | Properly type event. |
| `src/components/Flexiapps.tsx:14` | `projects` exported from component file (also lint error). | **medium** | Move to lib. |
| `src/components/App.tsx:47-49` | `{!isInView && <Connections />}` conditionally removes a fixed social sidebar from the DOM based on intersection — can cause layout shift and focus loss. | **medium** | Render `<Connections />` always (it's fixed-position, small). |
| `src/components/Hero.tsx:175` | `TypeAnimation sequence` repeats `Infinity` — accessibility: moving text can be distracting; no reduced-motion respect. | **medium** | Respect `prefers-reduced-motion` (stop repeating / reduce speed). |
| `src/lib/ProjectDatas.js` | `.js` file in a TypeScript project; `allowJs: true` masks it. Duplicate `src` Unsplash URLs used as placeholders for several projects instead of real screenshots. | **medium** | Rename to `.ts`/`tsx`; use the real local `assets/pro/*.png` images that already exist (erp, dash, head, sch, chat, buspark). |
| Assets | `buspark.png` 3.6 MB, `sup.png` 1.8 MB, `chat.png`/`dash.png`/`erp.png` ~1.0–1.25 MB, `head.png` 850 KB — unoptimized, served at full resolution. | **high** | Resize/compress project images (target <200 KB each) and use `next/image`-equivalent: Vite asset handling with explicit `width`/`height` and CSS `object-fit`, plus `loading="lazy"`. |
| `src/index.css` | Hides scrollbars entirely (`::-webkit-scrollbar { width: 0 }`) — removes scrollbar for keyboard/mouse users; `overflow-x-hidden` on body can mask horizontal overflow. | **medium** | Keep a thin styled scrollbar; rely on layout rather than hiding overflow. |
| `src/components/About.tsx:56` | "Gradient blob" (`blur-[140px] rounded-full`) — generic template styling the redesign should remove. | **medium** | Remove generic blobs; use defined design tokens. |
| `src/components/Skills.tsx:101-104` | Background blur blobs (`blur-[120px]`) — same generic styling. | **medium** | Remove. |
| No `next/image` equivalent | Vite project uses plain ``/`motion.img` with no optimized sizes or `sizes` attribute. | **medium** | Add width/height and lazy loading; serve correctly sized images. |
| `public/` | `pf.png` 126 KB used as favicon — oversized for an icon. | **low** | Use `favicon.svg` (already present) as the icon; keep `pf.png` only if needed elsewhere. |

### Low

| File:Line | Problem | Severity | Fix |
|---|---|---|---|
| `src/components/TechCloud.tsx:32` | `useMemo` unnecessary dependency warning. | **low** | Remove `skills` from deps. |
| `src/components/TechCloud.tsx:67` | setState-in-effect (lint). | **low** | See above. |
| `src/components/App.css` | `App.css` is never imported anywhere (dead file). | **low** | Delete or import it. |
| `src/components/UI/TextPressure.jsx`, `RotatingText.jsx`, `SplashCursor.jsx` | Heavy animation components imported nowhere in `App.tsx` (dead code). `SplashCursor` is a full WebGL fluid simulation. | **medium** | Delete unused files or keep only if used in redesign. |
| Dependencies | `motion` (duplicate of framer-motion), `clsx`, `tailwind-merge`, `react-router-dom` (unused) installed but not used in `src/`. | **medium** | Remove unused deps after confirming via build. |
| `src/lib/Testing.tsx` | Duplicate `ProjectDetails` copy, unused. | **low** | Delete. |
| `.history/` | Backup copies of source files litter the repo (lint reads them). | **low** | Add `.history/` to `.gitignore` and remove from working tree. |
| SEO (`index.html`) | No `<meta name="description">`, no Open Graph tags, no `og:image`, no sitemap, no `robots.txt`. | **medium** | Add description + OG meta; add `robots.txt` and `sitemap.xml` to `public/`. |
| Favicon | `index.html` points to `/pf.png` (PNG, 126 KB) instead of the SVG favicon. | **low** | Point to `/favicon.svg`. |
| Accessibility | No skip link, no explicit focus-visible beyond `.counter`, no `prefers-reduced-motion` handling anywhere, `target="_blank"` links mostly have `rel="noopener noreferrer"` (good). | **medium** | Add skip link, focus styles, reduced-motion media query. |
| Responsive | `ProjectsGallery` `h-[500vh]` / `w-[85vw]` cards will horizontally scroll or overflow at 360–768 px. `About`, `Skills`, `Hero` use `min-h-screen` which is tall on small devices. | **medium** | Test at 360, 768, 1024, 1440; ensure no horizontal scroll; use fluid min-heights. |

### Confirmed-by-running vs inferred
- **Confirmed (ran):** lint errors (Contact `any`, Flexiapps export, Skills render-time components, TechCloud `any`/useMemo/setState-in-effect), `tsc -b` passes, build passes with 1.58 MB chunk warning, `npm install` synced lockfile.
- **Inferred (read):** hardcoded EmailJS credentials, dead code (`SplashCursor`, `TextPressure`, `RotatingText`, `App.css`, `Testing.tsx`), unused deps, unoptimized images, missing SEO, missing reduced motion, scroll-jacking ProjectsGallery, continuous Lenis/GSAP/canvas rAF loops, `.history/` clutter.

---

## Summary & Design Plan (pending your approval)

**What this is:** A one-page portfolio for Prince D Alex (frontend / MERN stack developer, ~3 years experience, Bangalore). Real content kept: name, headline, roles, the 6 projects in `ProjectDatas.js`, the 4 Flexiapps experience cards, the tech lists, social links, resume link, email, phone.

**Proposed design direction (distinct, non-template):**
- **Colors:** Deep near-black background (`#020617` slate-950), a single accent color — electric cyan/blue (`#22d3ee`) — used sparingly as a precise accent (borders, active states, one highlight). Text in near-white/slate. No gradient blobs, no identical rounded cards everywhere. One strong visual motif: a thin 1px "technical drawing" grid/hairline rule system with sharp (not rounded) corners, plus small sharp accent squares.
- **Fonts:** `next/font` — **Krona One** (already used, for the name/headlines — bold, distinctive) paired with **Inter** for body (clean, readable). Defined as tokens in one file (`src/lib/design.ts` / CSS theme).
- **Layout:** Single column on mobile; hero says who I am + what I do + where to see work (GitHub/LinkedIn/resume) immediately. Projects are the focus — a dedicated, scrollable project gallery with real screenshots, large hero image per project, tech tags, live/GitHub links. About and Skills are secondary sections below. Contact footer at the end.
- **Main animation idea:** One memorable moment only — a smooth, deliberate "reveal" of the hero text/name on load (transform + opacity only), plus quiet hover/focus/click feedback (subtle scale, border color, accent flash). No fade-in on every section. Respect `prefers-reduced-motion`. CSS-first; Framer Motion only for the one hero moment if needed, loaded where used. No state updates on scroll/pointer frames.

**Phase 2 plan:** Create branch `fix/audit-critical`, fix critical/high (EmailJS env vars, ProjectsGallery replacement, bundle code-splitting, lazy 3D, remove heavy unused canvas effects), then medium. Run lint + type-check + build after each group.

---

**Please review the audit and the design plan above. Once you approve, I'll create a branch and begin Phase 2 (fixes).**
