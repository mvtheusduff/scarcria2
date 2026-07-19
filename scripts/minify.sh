#!/usr/bin/env bash
# Regenerates the minified production assets from source.
# Run this any time assets/css/style.css or assets/js/main.js changes —
# the HTML pages load the .min. files, not these, so edits here are
# invisible on the live site until this script runs again.
set -e
cd "$(dirname "$0")/.."

npx --yes clean-css-cli -O2 -o assets/css/style.min.css assets/css/style.css
npx --yes terser assets/js/main.js -c -m -o assets/js/main.min.js

echo "Minified assets regenerated: assets/css/style.min.css, assets/js/main.min.js"
