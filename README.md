# VEXORIA

Marketing site for VEXORIA: 60 systems across 12 domains, English and Arabic.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. Links the stylesheets and scripts below and carries the monogram inline. Ready to serve as-is. |
| `site.template.html` | The page markup with build markers. `build.py` turns this into `index.html`. |
| `site.css` | The site stylesheet. |
| `site.js` | The app: the 60 systems and their content, the views, the theme toggle, the EN/AR switch. |
| `upgrade.css` | Visual layer: type scale, spacing, covers, layout, responsive, RTL. |
| `upgrade.js` | Art system: 12 domain motifs, a generated cover for each system, the hero plate, article marks. |
| `monogram.b64` | The VX monogram as base64 WebP, kept as text so the repo holds no binaries. `build.py` inlines it into `index.html`. |
| `build.py` | Rebuilds `index.html` from the template and the monogram. |

## Build

```
python3 build.py
```

Rewrites `index.html`. No dependencies.

`python3 build.py --inline` writes `vexoria-single-file.html` instead: the same
page with the CSS, the scripts and the monogram all inlined, for dropping into a
host as one file. It is not committed because it is a build artifact.

## Deploy

```
npx vercel --prod
```

Or connect the repo in Vercel and let every push to `main` deploy. Vercel serves
`index.html` at the root with the default settings: no framework preset, no
build command, no output directory.

## Content that has no data behind it

These are hardcoded strings in `site.js` and need a decision, not a fix: the
`sales` count per system, the price-validity timers (`URGENCY_DAYS`), the star
ratings, the article view counts (`ART_VIEWS`), and the prices themselves
(`BASIC_P`, `PREM_P`). Nothing reads them from a source, so they render the
same for every visitor forever. Back them with real data or drop them.
