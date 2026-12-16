# Blog graphics

The blog's covers and in-article charts and diagrams are drawn from data, not exported from a
design tool. This keeps them consistent with the site: one dark brand cover style with the
merithyre. logo, and light in-article graphics in the site's fonts, colours and icons.

```
specs/<post-short-name>.json   one file per post: what each graphic shows
templates.mjs                  the templates (HTML + CSS)
brand.mjs                      fonts, logo and icons (lucide)
render.mjs                     renders specs to public/blog/graphics/*.webp
share-images.mjs               JPG copies of covers in public/blog/og/ for share cards (LinkedIn skips WebP);
                               render.mjs calls it, or run it alone to redo every cover
src/content/blog/graphics.json manifest written by render.mjs, read by the WordPress import
```

## Workflow

```bash
node scripts/blog-graphics/render.mjs --check            # validate every spec
node scripts/blog-graphics/render.mjs heymilo            # render graphics whose name or spec file contains "heymilo"
node scripts/blog-graphics/render.mjs                    # render everything (and drop graphics whose spec is gone)
python3 -I scripts/import-wordpress-posts.py <dump> --cache-dir <cache> --prune   # put them in the posts
```

The import replaces an image when the manifest has a graphic with the same name: `<short>-cover`
for the cover, `<short>-<n>` for the n-th inline image of a post (the names the import gives the
WordPress images). Images without a spec, such as screenshots of other companies' homepages, keep
the WordPress file.

## Spec file

```json
{
  "post": "<post slug>",
  "graphics": {
    "<short>-cover": { "template": "cover", "title": "...", "highlight": "...", "motif": { "type": "vs" }, "alt": "..." },
    "<short>-1": { "template": "bars", "title": "...", "items": [], "alt": "..." }
  }
}
```

Every graphic needs `alt` (what it shows, including the key numbers). No em dashes anywhere.
In text fields, `**bold**` and `==green highlight==` work, and `\n` breaks a line.

### Shared fields (light templates)

`eyebrow` (short label), `title`, `subtitle`, `note` (sentence under the graphic), `source` (footer).
Graphics are 720 px wide (rendered at 2x); height follows the content.

### Light templates

| template | data |
| --- | --- |
| `bars` | `items: [{label, sub?, value, display?, highlight?, tone?: "gold"}]`, `max?`, `ticks?: [n]`, `tickFormat?: "$k" \| "%"`, `labelWidth?` (px, default 210), `valueWidth?` |
| `columns` | vertical bars: `items: [{label, sub?, value, display?, highlight?, tone?}]`, `max?`, `height?` |
| `steps` | `items: [{title, body?, icon?, tag?, highlight?}]`, `layout?: "row" \| "column" \| "grid"` (row up to 5 by default), `columns?` (grid), `bracket?: {from, to, label}` (row) |
| `compare` | `panels: [{name, tagline?, icon? \| logo?: true, chip?, icons?: [icon], items: [text \| {label, value}], footer?, highlight?}]`, `vs?: true` |
| `cards` | `items: [{title, body?, icon?, tag?, stat?, highlight?, tone?: "warn" \| "dark"}]`, `columns?: 2 \| 3 \| 4` |
| `stats` | `items: [{value, label, source?, highlight?}]`, `columns?` |
| `table` | `columns: [text]`, `rows: [[cell]]`, `highlightColumn?`, `widths?: [css]`, `marks?: true` (cells "yes"/"no"/"partial"/"unknown" become icons), `legendLabels?: {Documented, Partly, "Not published", "Not offered"}`, `legendItems?` |
| `checklist` | `items: [{title, body?, tag?}]`, `columns?: 1 \| 2`, `tone?: "check" \| "number"` |
| `timeline` | `items: [{time, title, body?, tag?, highlight?}]` |
| `donut` | `segments: [{label, value, display?}]`, `center: {value, label}`, `aside?: {title, items: [{label, value}]}` |
| `funnel` | `panels: [{name, icon? \| logo?: true, stages: [{label, value}], result?, highlight?}]` |
| `hours` | week grid of office vs other hours: `office?: {days: [0-6], from, to}`, `legend?`, `stats?: [{value, label, highlight?}]` |
| `html` | `html`: free-form body using the CSS classes in templates.mjs (`card`, `hi`, `h`, `p`, `chip`, `badge`, `grid`, `row`, `num`) and icons as `{{icon:name:size}}` |
| `image` | `src`: `{{asset:file.webp}}` from `scripts/blog-graphics/assets/`, optional `width` (px, default 720). A plain image with no chrome, for product screenshots. `{{asset:…}}` also works inside `html` bodies |

`highlight` marks the MeritHyre / recommended item in brand green. `logo: true` shows the
merithyre. app icon. Icons are [lucide](https://lucide.dev/icons) names, such as `mic`, `video`,
`message-square`, `file-text`, `clock`, `shield-check`, `users`, `search`, `calendar`.

### Covers and banners (dark)

`template: "cover"` (1600 x 840; a 1200 x 630 JPG copy in public/blog/og/ is the share image) or `"banner"` (a graphic in the article body):

- `title` (keep it under about 60 characters; defaults to the post title), `highlight` (words at the
  end of the title that get the green-to-gold underline), `kicker?` (one short line), `category`
  (defaults to the post's category)
- `motif`: the product-style card on the right
  - `vs` `{a, aSub?, aIcon?, b?, bSub?}`: a competitor against MeritHyre AI
  - `ranked` `{heading, sub?, meta?, rows: [{name, score}]}`: a ranked shortlist
  - `bars` `{heading, sub?, items: [{label, value, display?, highlight?}]}`
  - `checklist` `{heading, sub?, items: [text]}`
  - `formats` `{heading?, sub?, items?: [{icon, label, sub}]}`: voice, video and text
  - `clock` `{time: "2:14", ampm?, label?, sub?}`: 24/7 interviews
  - `steps` `{heading, sub?, items: [{label, icon?}]}`
  - `stat` `{value, label, sub?, items?: [text]}`
  - `chat` `{question, answer?, rows?: [{name, score}]}`: the AI recruiting assistant
  - `stack` `{layers: [text]}`: a tech stack, top layer first
  - `scorecard` `{heading, sub?, meta?, items: [{label, value, good?}]}`
- `pill?`: `{text, tone: "gold" | "mint" | "glass", icon?}`, a badge in the bottom-right corner
