#!/usr/bin/env python3
"""Build index.html from the sources in this folder.

index.html links site.css, upgrade.css, site.js and upgrade.js, and carries the
monogram inline, so the page is ready to serve as-is (Vercel, any static host).
`build.py --inline` instead produces vexoria-single-file.html with every asset
inlined, for dropping into a host as one file.
"""
import pathlib, sys

ROOT = pathlib.Path(__file__).parent
read = lambda p: (ROOT / p).read_text(encoding="utf-8")

# the monogram ships as base64 text so the repo stays text-only
monogram = "data:image/webp;base64," + "".join(read("monogram.b64").split())

out = read("site.template.html").replace("__VEX_MONOGRAM__", monogram, 1)

if "--inline" in sys.argv:
    out = out.replace(
        "<style>__VEX_SITE_CSS__</style>",
        "<style>\n" + read("site.css") + "\n</style>\n<style id=\"vex-upgrade\">\n" + read("upgrade.css") + "\n</style>", 1)
    out = out.replace(
        "<script>__VEX_SITE_JS__</script>",
        "<script>\n" + read("site.js") + "\n</script>\n<script id=\"vex-upgrade-js\">\n" + read("upgrade.js") + "\n</script>", 1)
    dest = "vexoria-single-file.html"
else:
    out = out.replace(
        "<style>__VEX_SITE_CSS__</style>",
        '<link rel="stylesheet" href="site.css?v=2">\n<link rel="stylesheet" href="upgrade.css?v=2">', 1)
    out = out.replace(
        "<script>__VEX_SITE_JS__</script>",
        '<script src="site.js?v=2"></script>\n<script src="upgrade.js?v=2"></script>', 1)
    dest = "index.html"

left = [m for m in ("__VEX_MONOGRAM__", "__VEX_SITE_CSS__", "__VEX_SITE_JS__") if m in out]
if left:
    raise SystemExit("unreplaced markers: " + ", ".join(left))

(ROOT / dest).write_text(out, encoding="utf-8")
print(f"built {dest} — {len(out.encode())/1024:.0f} KB")
