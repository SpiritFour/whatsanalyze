#!/bin/sh
# Run from the repo root with librsvg and ImageMagick 7.
set -eu

# Original 4/2/5/3/4 chart. Each square spans two units on a three-unit
# pitch. Keep the same grid in the inverse, favicon and launcher artwork.
chart='M5 10h2v2H5z M5 13h2v2H5z M5 16h2v2H5z M5 19h2v2H5z
    M8 16h2v2H8z M8 19h2v2H8z
    M11 7h2v2H11z M11 10h2v2H11z M11 13h2v2H11z M11 16h2v2H11z M11 19h2v2H11z
    M14 13h2v2H14z M14 16h2v2H14z M14 19h2v2H14z
    M17 10h2v2H17z M17 13h2v2H17z M17 16h2v2H17z M17 19h2v2H17z'

# Keep the original intrinsic ratio for layout. Snap the shared chart to
# the pixel grid instead of shrinking the old 507 x 508 bitmap coordinates.
# A 1440-unit canvas gives 60 units per pixel at 24px, 48 at 30px.
# Offset the grid so all 18 cutouts round alike at common display scales.
cat > static/whatsanalyze.svg <<EOF_MARK
<svg xmlns="http://www.w3.org/2000/svg" width="507" height="508" viewBox="0 0 1440 1440" shape-rendering="crispEdges">
  <style>
    /* Four pixels between centers in the 28px footer and 30px header.
       The SVG viewport is the image size, independent of page width. */
    @media (min-width: 27px) {
      path { transform: translate(-78px, -108px) scale(68.57); }
    }
    @media (min-width: 29px) {
      path { transform: translate(-36px, -68px) scale(64); }
    }
  </style>
  <path fill="white" fill-rule="evenodd" transform="translate(-18 -21) scale(62)" d="M0 0H24V24H0Z
    $chart"/>
</svg>
EOF_MARK

# The old 48px favicon had a one-pixel white border.
cat > static/favicon.svg <<EOF_FAV
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24">
  <style>
    /* At 16px, align each square to one pixel with a one-pixel gap. */
    @media (max-width: 16px) {
      path { transform: translate(-.75px, -.75px); shape-rendering: crispEdges; }
    }
  </style>
  <rect width="24" height="24" fill="white"/>
  <rect x=".5" y=".5" width="23" height="23"/>
  <path fill="white" d="$chart"/>
</svg>
EOF_FAV

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
# librsvg uses the intrinsic viewport for media queries.
sed 's/<path /<path transform="translate(-.75 -.75)" shape-rendering="crispEdges" /' static/favicon.svg |
  rsvg-convert -w 16 > "$tmp/16.png"
for size in 32 48; do
  rsvg-convert -w "$size" static/favicon.svg > "$tmp/$size.png"
done
magick "$tmp/16.png" "$tmp/32.png" "$tmp/48.png" static/favicon.ico

# Match the original launcher placement on a 587-unit canvas. For Android
# masks leave room around the lower corners inside the 80% safe circle.
tile() {
  cat <<EOF_TILE | rsvg-convert -w "$1" > "static/$2.png"
<svg xmlns="http://www.w3.org/2000/svg" width="587" height="587" viewBox="0 0 587 587">
  <rect width="587" height="587" fill="black"/>
  <path fill="white" transform="translate(294 290) scale($3) translate(-12 -12)" d="$chart"/>
</svg>
EOF_TILE
}

tile 180 apple-touch-icon 20.666667
for size in 192 512; do
  tile "$size" "icon-$size" 20.666667
  tile "$size" "icon-maskable-$size" 20
done
