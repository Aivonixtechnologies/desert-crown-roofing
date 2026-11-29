# Desert Crown Roofing website

Astro 5 static site with Preact islands (lead form, estimate tool, roof age checker) and Tailwind CSS v4.

## Run

```
npm install
npm run dev       # http://localhost:4321 while editing
npm run build     # static files in dist/
npm run preview   # serve dist/
```

## Notes

- Business facts (phone, email, license, warranty) live in `src/data/site.ts` and flow to every page, the schema and `llms.txt`.
- `isMockup: true` in `site.ts` adds `noindex` to every page. Set it to `false` at launch.
- Services, cities and article images: `src/data/`. Service pages share `src/components/ServicePage.astro`.
- Stays on Astro 5: the build PC blocks the native compiler that newer Astro versions need.
