# CLAUDE.md

Personal résumé/portfolio site for Wisdom Okechukwu (fullstack software engineer). It's a Next.js App Router site built as a **static export**: no server, no API routes, no runtime data.

## Commands

- Node 24 (`node -v` → v24.x). Install with `npm ci`.
- `npm run dev`: local dev server
- `npm run build`: static export to `out/` (this is the deploy artifact)
- `npm run lint`: ESLint (flat config: `eslint-config-next` core-web-vitals + typescript)

There are no tests. Check changes with `npm run lint` and `npm run build`.

## Stack

- Next.js 16 (`output: "export"`, `experimental.agentFeedback` in `next.config.ts`), React 19, TypeScript strict, path alias `@/*` → repo root.
- Next 16 APIs differ from older versions (e.g. `params` is a `Promise` and must be awaited). Bundled docs are in `node_modules/next/dist/docs/`. Read them before you rely on memory.
- Styling is **plain CSS in `app/globals.css`** (CSS custom properties on `:root`: `--paper`, `--ink`, `--butter`, `--gold`, `--blue`, `--rule`, `--display`, `--body`). There's no Tailwind or CSS framework.
- Hosting config: `.openai/hosting.json` serves the `out/` directory. `metadataBase` in `app/layout.tsx` points at the live site URL.

## Layout

- `app/portfolio.ts`: **single source of truth for all content**: `profile` (email, WhatsApp, résumé path), `roles` (employment history; `id` is the slug used in URLs/anchors), `toolkit` (skills grouped, each with a `logo` filename), `highlights` (selected-work cards, `as const` so `icon` is a typed union). Change content here, not in JSX.
- `app/components/resume-sections.tsx`: the section components `Work`, `Experience`, `Profile`, `Toolkit`, `Contact`. These are server components, reused across pages.
- `app/page.tsx`: homepage (poster/cover hero, "Where I've worked" strip, then all sections).
- `app/layout.tsx`: fixed masthead (`.mast`), nav anchors to `/#about`, `/#work`, `/#experience`, `/#contact`, footer, and mounts `<ScrollNavigation/>`.
- Secondary routes: `/about`, `/contact`, `/skills`, `/project`, `/project/[slug]` (role detail via `generateStaticParams` over `roles`). `/projects` and `/projects/[slug]` are **re-export aliases** of the `project` routes. Keep them in sync by re-exporting, not by duplicating code.
- Client behavior: `components/portfolio-scroll.js`'s `installPortfolioScroll()` handles eased in-page anchor scrolling (honors `prefers-reduced-motion`, cancels on user input), opens and closes career stories (`.open-story` / `.story-cover` / `.close-story` toggle `.is-open`), and sets `body[data-header-tone]` to light or dark depending on the section under the masthead. It's mounted by `scroll-navigation.tsx` and is **plain JS on purpose**: it's shared with `Homepage Preview.html`.

## Assets (`public/`)

- `wisdom-okechukwu-resume.pdf`: source résumé, linked for download in several places
- `wisdom-sweatshirt.webp` (hero/OG image), `wisdom-portrait.webp`, `wisdom-logo.jpg` (brand/favicon)
- `tool-logos/<logo>.svg`: one per `toolkit[].skills[].logo`. Adding a skill requires a matching SVG.
- `work/<icon>.webp`: one per `highlights[].icon` (`payments`, `fraud`, `security`)
- `licenses/`: third-party license texts. Record image/logo provenance in `IMAGE_CREDITS.md`.
- Images use `next/image` with `unoptimized` (required for static export).

## Homepage Preview.html

`Homepage Preview.html` is a standalone, self-contained copy of the homepage (inlined CSS, JS, and assets) that opens directly from disk. Nothing in the repo generates it. If you change homepage markup, `globals.css`, or `portfolio-scroll.js`, the preview goes stale until it's regenerated.

## Conventions

- Compact JSX style: short components often sit on one line, with self-closing tags without a space before `/>`. Match the surrounding density.
- Accessibility is deliberate. Keep the skip link, `aria-label`/`aria-labelledby`, empty `alt=""` on decorative images, `aria-hidden` on decorative art, focus management in the scroll script, and reduced-motion handling.
- Copy uses typographic punctuation (’ — · é in "Résumé"). Keep it.
- `out/`, `.next/`, and `*.tsbuildinfo` are build output. Don't edit them by hand.
