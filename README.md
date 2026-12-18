# Valor Horses for Heroes

Next.js (App Router) + TypeScript + Tailwind CSS. Site for valorhorses.com.

- Indexing allowed. `app/robots.ts` points crawlers at `app/sitemap.ts`. Old Wix URLs redirect in `next.config.ts`.
- Practice facts and page copy live in `lib/content.ts`. `SHOW_EQUINE` lives in `lib/flags.ts`.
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
