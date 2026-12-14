#!/usr/bin/env bash
set -euo pipefail

# Converts a cloned copy of this repository into your own personal Link-in-Bio site
# using the starter files in ./template/ while keeping required attribution intact.

AUTO_YES="${1:-}"

if [ ! -d "./template" ] || [ ! -f "./template/index.html" ]; then
  echo "Error: Run this script from the repository root where ./template/ exists." >&2
  exit 1
fi

if [ "$AUTO_YES" != "-y" ] && [ "$AUTO_YES" != "--yes" ]; then
  echo "This will replace root index.html and ./assets/ with the clean ./template/ starter kit,"
  echo "remove the author's personal photos, and clean up ./template/ and ./setup.sh."
  printf "Continue? [y/N] "
  read -r reply
  case "$reply" in
    [yY][eE][sS]|[yY]) ;;
    *) echo "Cancelled."; exit 0 ;;
  esac
fi

rm -f ./assets/images/profile-pic.jpg ./assets/images/profile-matcha.jpg ./assets/images/preview.png
mkdir -p ./assets/images ./assets/icons

cp ./template/index.html ./index.html
cp ./template/assets/style.css ./assets/style.css
cp ./template/assets/app.js ./assets/app.js
cp ./template/assets/images/avatar-placeholder.svg ./assets/images/avatar-placeholder.svg
cp ./template/assets/icons/*.svg ./assets/icons/
cp ./template/ICONS.md ./ICONS.md

rm -rf ./template
rm -f ./setup.sh

echo "Done! Next steps:"
echo "  1. Open index.html and change data-palette=\"matcha\" to pick your pastel palette."
echo "  2. Replace Your Name, tagline, avatar-placeholder.svg, and links."
echo "  3. Copy any extra SVGs from ICONS.md (or ./assets/icons/)."
echo "  4. Keep the footer credit link to https://github.com/srinivasa-dev/link-in-bio."
