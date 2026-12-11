# Valor Horses for Heroes — preview site

Next.js (App Router) + TypeScript + Tailwind CSS. **Preview build for owner approval. Not the live site.**

- Indexing blocked three ways: `robots` metadata in `app/layout.tsx`, `X-Robots-Tag` header in `next.config.ts`, and `app/robots.ts` (disallow all).
- No database, no forms, no analytics, no tracking.
- Design tokens live in `app/globals.css` (`:root`). Swap in the logo colors there; components only use the variables.
- Site constants (appointment URL, phone, nav, offices) live in `lib/site.ts`.

```bash
npm install
npm run dev
```

## Brand crest

The crest lives at `public/brand/valor-crest.jpg` (1024x1024 JPEG on #050505). After replacing it, regenerate the favicons:

```bash
npm run icons
```
