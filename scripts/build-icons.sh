#!/bin/sh
# Run from the repo root with librsvg and ImageMagick 7. The SVG is also
# the tab icon and the transparent mark alongside the wordmark.
set -eu

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for size in 16 32 48; do
  rsvg-convert -w "$size" static/favicon.svg > "$tmp/$size.png"
done
magick "$tmp/16.png" "$tmp/32.png" "$tmp/48.png" static/favicon.ico

# Center the body optically, allowing for the tail at bottom left.
# On maskable icons the whole silhouette fits a circle of radius 6.4/16.
tile() {
  cat <<EOF_TILE | rsvg-convert -w "$1" > "static/$2.png"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16">
  <linearGradient id="teal" x2="0.35" y2="1">
    <stop stop-color="#0aad8c"/>
    <stop offset="1" stop-color="#00765f"/>
  </linearGradient>
  <rect width="16" height="16" fill="url(#teal)"/>
  <g transform="translate(8 8.36) scale($3) translate(-8 -8)">
    $(sed '1d;$d;s/fill="[^"]*"/fill="white"/' static/favicon.svg)
  </g>
</svg>
EOF_TILE
}

tile 180 apple-touch-icon .75
for size in 192 512; do
  tile "$size" "icon-$size" .75
  tile "$size" "icon-maskable-$size" .625
done
