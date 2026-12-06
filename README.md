# Dilay Düzler / spacepumk

An Astro music photography portfolio. The homepage mixes photographs across shows; the complete selection is at `/gallery/`. The old show posts remain at `/blog/` and existing post URLs still work. The former `/map/` route redirects to the photo index.

## Develop and publish

Use Node 22, then `npm ci` and `npm run dev`. Run `npm run build` for the static production site. Pushing `main` publishes through the existing GitHub Pages workflow to https://spacepumk.github.io/.

## Change photographs and captions

- `src/data/photos.json`: artist, city, description, original filename and dimensions. Seven 5SOS images have an empty city because the supplied PDF does not identify their location; fill those in when known. No locations were guessed.
- `src/components/PhotoGallery.astro`: the `edit` array controls the homepage selection and order. All 38 unique photographs from the supplied portfolio folder are in the full index. The nested folder only contains duplicate filenames and was not imported again.
- `src/pages/index.astro`: the opening image and homepage text.
- `src/pages/about.astro`: the About page text.
- `src/layouts/Portfolio.astro`: navigation, email, social links, footer and metadata.
- `public/photos/about.webp`: replace this file to change the portrait. The existing portrait has been retained.
- `src/styles/portfolio.css`: the design and responsive layouts.

Photographs use 600, 1200 and 2400 px WebP exports. To regenerate from your originals, run `npm run photos -- /absolute/path/to/portfolio`. Originals are not modified. New photos also need an entry in `photos.json`; match its dimensions to the original image.

Artist and city captions were matched against the supplied portfolio PDF. The Instagram handle follows the PDF: `@spacepumk.io`.

## Old version and recovery

The repository branch `archive/pre-redesign-2026-12-06` preserves the previous published source at `b239ac78b8f027224844394fd755643c5322a129`. The original local folder was left untouched. A separate `portfolio-original-2026-12-06.tar.gz` backup preserves its source, public assets and existing build, including local differences from the published version. Dependencies and Git internals are omitted from that portable backup; `npm ci` restores dependencies.

## Verification

Production build, desktop/mobile layout checks, photo selection/index controls, keyboard viewer navigation, Escape dismissal, focus return, and all image asset references were checked during the redesign. The site publishes static HTML/CSS/JS: there is no server-side application or image upload endpoint.

The inherited Astro 5 dependency tree reports npm audit advisories. A major-version framework upgrade is separate maintenance; do not expose the development server publicly.
