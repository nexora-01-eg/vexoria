#!/usr/bin/env python3
"""Build index.html from the sources in this folder.

The deployable page is one self-contained file: every stylesheet, script and
image is inlined. Vercel serves index.html at the root with no build step, so
the sources are for editing and the built file is for shipping.
"""
import base64, pathlib

ROOT = pathlib.Path(__file__).parent
read = lambda p: (ROOT / p).read_text(encoding="utf-8")

out = read("site.template.html")
# the monogram ships as base64 text so the repo stays text-only
monogram = "".join((ROOT / "monogram.b64").read_text().split())

out = out.replace("__VEX_MONOGRAM__", "data:image/webp;base64," + monogram, 1)
out = out.replace("__VEX_SITE_CSS__", read("site.css"), 1)
out = out.replace("__VEX_SITE_JS__", read("site.js"), 1)

# upgrade layer: styles after the site stylesheet, script after the app
out = out.replace("</head>", '<style id="vex-upgrade">\n' + read("upgrade.css") + "\n</style>\n</head>", 1)
out = out.replace("</body>", '<script id="vex-upgrade-js">\n' + read("upgrade.js") + "\n</script>\n</body>", 1)

left = [m for m in ("__VEX_MONOGRAM__", "__VEX_SITE_CSS__", "__VEX_SITE_JS__") if m in out]
if left:
    raise SystemExit("unreplaced markers: " + ", ".join(left))

(ROOT / "index.html").write_text(out, encoding="utf-8")
print(f"built index.html — {len(out.encode())/1024:.0f} KB")
