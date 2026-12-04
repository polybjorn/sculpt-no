// Where the site is built for. Going live is the one line below: `true` builds
// for https://sculpt.no at the root, with a sitemap and no noindex; `false`
// builds the GitHub Pages preview under /sculpt-no/, kept out of search
// engines (Layout.astro) so it never competes with the live site. A build
// with the two halves disagreeing fails test/build.test.mjs.
export const launched = false;

// LAUNCH_SITE builds the launch state ahead of time, so a measurement can
// check the sitemap and indexing the preview leaves out. PREVIEW_BASE puts a
// branch preview on a subpath of its own.
export const site = process.env.LAUNCH_SITE ?? (launched ? 'https://sculpt.no' : 'https://polybjorn.github.io');
export const isPreview = !site.includes('sculpt.no');
export const base = process.env.PREVIEW_BASE ?? (isPreview ? '/sculpt-no' : '/');
