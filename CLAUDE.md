# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test runner is configured.

## Architecture

This is a **Next.js App Router** application (Next.js 16, React 19, TypeScript, Tailwind CSS v4).

**Current state:** Greenfield project — only the Create Next App scaffold exists. No pages, components, API routes, database, or state management have been implemented yet.

**Key conventions:**
- App Router with server components by default (`src/app/`)
- Import alias: `@/*` resolves to `./src/*`
- TypeScript strict mode enabled
- Tailwind CSS v4 via PostCSS (`@import "tailwindcss"` in globals.css)
- CSS variables for theming with automatic dark mode via `prefers-color-scheme`

**Entry points:**
- `src/app/layout.tsx` — root layout (metadata, Geist font setup)
- `src/app/page.tsx` — home page
- `src/app/globals.css` — global styles and CSS custom properties
