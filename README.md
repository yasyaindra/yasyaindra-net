# Personal Blog (Astro + shadcn/ui + Tailwind CSS + TypeScript + MDX)

A minimalist, typography-first personal website and blog inspired by [leerob.com](https://leerob.com), built with:

- **Astro 6** (with View Transitions via `ClientRouter`, RSS, and Sitemap)
- **MDX** (`@astrojs/mdx`) with typed Content Collections and Shiki dual-theme syntax highlighting
- **Tailwind CSS v4** (`@tailwindcss/vite` + `@tailwindcss/typography`)
- **shadcn/ui** components (`Button`, `Badge`, `Card`, `Input`, `Textarea`, `Label`, `Separator`, `Tabs`)
- **React 19** (`@astrojs/react`) for focused interactive islands
- **TypeScript** (strict mode)

## Pages

- `/` — Home (intro bio with short/long toggle, focus areas, recent writing, featured projects, connect)
- `/projects` — Filterable projects showcase
- `/blog` — Chronological MDX blog index with instant search and tag filtering
- `/blog/[slug]` — Individual MDX blog post with custom components (`Callout`, `CodeHeader`) and post navigation
- `/contact` — Direct email copy button, social channels, and validated contact form
- `/rss.xml` — RSS feed

## Customization

1. Edit personal details, bio, social links, and projects in `src/data/site.ts`.
2. Update `site` in `astro.config.mjs` to your production domain.
3. Add new `.mdx` posts inside `src/content/blog/`.

## Commands

```bash
pnpm dev      # Start local dev server
pnpm check    # Run Astro & TypeScript checks
pnpm build    # Build static production site to ./dist
pnpm preview  # Preview the production build locally
```
