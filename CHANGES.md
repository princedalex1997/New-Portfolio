# Changes

All work is on branch `fix/audit`. Every finding in `AUDIT.md` is marked fixed (or fixed with a note where user action/confirmation is still required).

## 1. Cleanup and dependencies
- Removed dead files: `.history/`, `App.css`, `Testing.tsx`, `SplashCursor.jsx`, `TextPressure.jsx`, `RotatingText.jsx`, unused icons/assets, Vite default `favicon.svg`/`vite.svg`/`react.svg`, tracked `.DS_Store` files.
- Removed `Experience.tsx` (contained placeholder jobs not present in the real content) and its fictional entries.
- Uninstalled unused dependencies: `motion` (only `framer-motion` was imported), `clsx`, `tailwind-merge`, `react-router-dom`.
- Added `.env`, `.env.local`, `.env.*.local`, and `.history/` to `.gitignore`; added `.env.example` documenting `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
- **Reason:** reduce install size, remove dead code/lint noise, and stop secrets/config from being committed.

## 2. Lint and type fixes
- Fixed all 7 lint errors and 1 warning (`npx eslint src` now reports 0 problems).
- `Contact.tsx`: typed `ChangeEvent`/`FormEvent<HTMLFormElement>` instead of `any`.
- `Flexiapps` project data moved out of the component into `src/lib/experience.ts`; `Skills` uses module-scope data with stable keys (`tech.name`); removed render-time components and `useMemo`/`setState` issues in `TechCloud`.
- Removed `allowJs` from `tsconfig.app.json` (no JS source left in `src/`).

## 3. Contact form
- EmailJS credentials read from `VITE_EMAILJS_*` via `import.meta.env` (typed in `src/vite-env.d.ts`).
- Removed all `alert()` calls. Added inline validation for name/email/message, `aria-invalid` + `aria-describedby` error links, accessible labels, sending/success/error states in an `aria-live="polite"` region, and disabled submit while sending.
- Missing env vars show a friendly message with the direct email address instead of failing silently.
- **Reason:** the audit's "critical" item and better form UX/accessibility. Note: `VITE_` variables are bundled into the client and are publicly visible — that is expected for EmailJS's public key. Never put an EmailJS **private** key in a `VITE_` variable.

## 4. Projects section
- Replaced the `500vh` sticky scroll-jack gallery with a responsive 1 / 2 / 3-column grid using the existing `ProjectDetails` card.
- Converted `src/lib/ProjectDatas.js` to `src/lib/projects.ts` with a typed `Project` model; kept all real titles, descriptions, tech lists, tags, live/GitHub links.
- Replaced duplicate Unsplash placeholders with the local screenshots (`src/assets/pro/*.jpg`), with explicit `width`/`height`, `loading="lazy"`, `decoding="async"`.

## 5. Performance
- Compressed all project/experience images to 110–178 KB JPEGs (all under 200 KB, 1100–1200 px wide; original multi-MB PNGs removed). AVIF images were already 18–29 KB.
- Removed the Hero's empty Three.js `BackgroundCanvas` (it contained only lights/environment, no meshes).
- Replaced the Three.js `TechCloud` with a lightweight CSS 3D cloud, lazy-loaded via `React.lazy`/`Suspense` and `IntersectionObserver` near the viewport. Animation pauses off-screen and when the tab is hidden; static under reduced motion.
- Uninstalled `@react-three/fiber`, `@react-three/drei`, `three`, and the external Google Fonts URL for the 3D text disappeared with it.
- Lenis RAF is cancellable, pauses when the tab is hidden, and is skipped entirely under reduced motion.
- Self-hosted fonts in `public/fonts/` (Krona One 400; Inter 400/500/600) with `@font-face`, preloaded in `index.html`, removing the multi-subset `@fontsource` CSS (CSS 46 KB → 25.5 KB) and `@fontsource/*` dependencies. Licenses included in `public/fonts/`.
- **Result:** main JS chunk 249.5 kB (gzip 78.5 kB), lazy 3D chunk 0.62 kB, CSS 25.6 kB (gzip 6 kB). No chunk exceeds 500 kB; Vite no longer emits the chunk-size warning.

## 6. Redesign (tokens + typography)
- Added design tokens in `src/index.css` `@theme`: near-black `#020617` background, surfaces, hairlines, `#22d3ee` accent, Krona One display / Inter body fonts, fluid display type and section spacing tokens.
- Rebuilt Hero, Projects, About, Skills, Experience, Tech Cloud and Contact with sharp corners, 1px hairline rules, small accent squares, and a subtle hairline grid behind the hero. Removed gradient blur blobs in `About`/`Skills` and uniform rounded glass cards.
- Replaced hover-only fixed `Connections` sidebar with always-rendered accessible social/contact links in the Hero and Contact footer (real GitHub, LinkedIn, email, WhatsApp, Instagram, phone, resume links).
- Removed `framer-motion`, `gsap`, `react-icons`, `ScrollReveal`, `Cards`, `DecryptedText`, `TextAnimation`, `CanvasCursor`/`useCanvasCursor` once the redesign no longer used them (all verified unused via search before removal).
- Kept all real content (name, roles, stats, projects, experience, skills, socials, resume).

## 7. Motion and reduced motion
- One hero reveal on load (CSS `transform` + `opacity`, staggered via CSS custom property) plus quiet hover/focus feedback on border colour/transform/opacity.
- `prefers-reduced-motion: reduce`: disables Lenis, replaces the typing loop with static role text, disables hero reveal, CSS transitions/animations, and Tech Cloud rotation.
- Content is never hidden waiting for JS animation; added a `<noscript>` fallback with name, role, email, GitHub, LinkedIn, and resume link.

## 8. Accessibility and SEO
- Skip link (`Skip to content` → `#main`), global `:focus-visible` accent outline, visible thin styled scrollbar (replacing the hidden scrollbar), removed `overflow-x-hidden`.
- Labelled form fields, error descriptions, `aria-live` status, decorative images marked `alt=""`/`aria-hidden`, project/skill images have descriptive alt text.
- `index.html`: proper title, meta description, canonical, robots, Open Graph, Twitter card, `og-image.png` (1200×630, 47 KB), JSON-LD Person, theme-color, preserved Google site verification tag.
- Added `public/favicon.svg` (new small brand mark, replaces 126 KB `pf.png` and the deleted Vite default icon), `public/robots.txt`, `public/sitemap.xml`.

## Verification

Run after each group (and at the end):
- `npx tsc -b` — passes, no errors.
- `npx eslint src` — 0 errors, 0 warnings.
- `npm run build` — passes, no chunk > 500 kB (no warning).
- `npm audit --omit=dev` — 0 vulnerabilities. (`npm audit` reports dev-only transitive advisories; see below.)
- Responsive check in headless Chrome on the production build at 360 / 768 / 1024 / 1440 px: `scrollWidth <= innerWidth` at all widths, 0 overflowing elements.
- Lighthouse 13.9.1, mobile preset, against local `vite preview` of the production build:
  - **Performance 96 · Accessibility 100 · Best Practices 100 · SEO 100**
  - LCP 2.3 s · FCP 0.8 s · CLS 0 · TBT 180 ms · Speed Index 0.9 s
  - (Local preview; production hosting scores can vary slightly.)

## Still to do by you

1. **EmailJS environment variables on your host** (e.g. Vercel → Project → Settings → Environment Variables), for Production (and Preview/Development if wanted):
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
   - For local development, copy `.env.example` to `.env` and fill the same values. Redeploy after adding them.
2. **EmailJS dashboard hardening** (recommended because `VITE_` values are public in the client bundle):
   - Restrict allowed domains/origins to your live domain (and `localhost` for dev).
   - Enable spam/bot protection (CAPTCHA or EmailJS rate limiting).
   - Confirm the template uses `from_name`, `from_email`, `message`.
   - Since the old IDs were committed in git history, rotate the EmailJS public key if you want a clean slate (public keys are not secrets, but the old ones are known).
3. **Confirm the live domain.** I used `https://princedalexander.vercel.app/` from the README for canonical, Open Graph, JSON-LD, `public/robots.txt`, and `public/sitemap.xml`. If your live domain differs, update those files (and ideally the README link).
4. **Confirm project screenshot mapping** (inferred from filenames): BusPark → `buspark.jpg`, E-Commerce → `erp.jpg`, Inventory Dashboard → `dash.jpg`, Headphones → `head.jpg`, School ERP → `sch.jpg`, Chat App → `chat.jpg`; experience cards: Sup → `sup.jpg`, Aca → `aca.jpg`, Edm → `edm.jpg`, Bus → `bus.jpg`. Replace any that don't match the right project.
5. **Review the OG image** (`public/og-image.png`) — generated on-brand with your real name/role/stats. Replace it with a real screenshot if you prefer.
6. **Optional:** `README.md` still describes the old stack (Framer Motion, Three.js, React Three Fiber). It doesn't affect the app, but you may want to refresh it. `npm audit` still shows dev-only transitive advisories (production audit is clean); run `npm audit` and review if you want to address those.
