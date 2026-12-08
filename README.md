# Dilay Düzler / spacepumk

An Astro music photography portfolio. The homepage mixes photographs across shows; the complete selection is at `/gallery/`. The old show posts remain at `/blog/` and existing post URLs still work. The interactive photo map is at `/map/`. The map and About content have their own pages, linked from the navigation; the homepage focuses on photography. City buttons and map markers open the matching photographs.

## Develop and publish

Use Node 22, then `npm ci` and `npm run dev`. Run `npm run build` for the static production site. Pushing `main` publishes through the existing GitHub Pages workflow to https://spacepumk.github.io/.

## Change photographs and captions

- `src/data/photos.json`: artist, city, description, original filename and dimensions. All 36 photographs have locations; the seven previously unlocated 5SOS photographs were confirmed by Dilay on December 8, 2026.
- `src/data/places.json`: editable city coordinates for the map. Assign a photo’s `city` in `photos.json` to the exact city name here to connect it. All photographs are connected to their city on the map.
- `src/scripts/gallery-layout.ts`: equal-height gallery rows; default desktop photographs never exceed 320 px high and retain their original framing.
- `src/components/PhotoGallery.astro`: the `sequence` array controls which photographs appear first; every remaining photograph follows. All photographs are shown by default on both the homepage and gallery page. The full index contains 36 photographs; the two removed Gros Boris photographs are excluded from both the gallery and map. The nested folder only contains duplicate filenames and was not imported again.
- `src/pages/index.astro`: the three opening photographs in equal 4:3 frames spanning the full viewport width and homepage text.
- `src/pages/about.astro`: the About page text.
- `src/layouts/Portfolio.astro`: navigation, email, social links, footer and metadata.
- `public/photos/about-jpn.webp`: the current About portrait. The previous portrait is retained in `public/photos/about.webp`.
- `src/styles/portfolio.css`: the design and responsive layouts.

Photographs use 600, 1200 and 2400 px WebP exports. To regenerate from your originals, run `npm run photos -- /absolute/path/to/portfolio`. Originals are not modified. New photos also need an entry in `photos.json`; match its dimensions to the original image.

Artist and city captions were matched against the supplied portfolio PDF. The Instagram handle follows the PDF: `@spacepumk.io`.

## Old version and recovery

The branch `archive/first-redesign-2026-12-06` preserves the first redesign before the gallery/map revision.

The repository branch `archive/pre-redesign-2026-12-06` preserves the previous published source at `b239ac78b8f027224844394fd755643c5322a129`. The original local folder was left untouched. A separate `portfolio-original-2026-12-06.tar.gz` backup preserves its source, public assets and existing build, including local differences from the published version. Dependencies and Git internals are omitted from that portable backup; `npm ci` restores dependencies.

## Verification

Production build, desktop/mobile layout checks, photo selection/index controls, keyboard viewer navigation, Escape dismissal, focus return, and all image asset references were checked during the redesign. The site publishes static HTML/CSS/JS: there is no server-side application or image upload endpoint.

The inherited Astro 5 dependency tree reports npm audit advisories. A major-version framework upgrade is separate maintenance; do not expose the development server publicly.
