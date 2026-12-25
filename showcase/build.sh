#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
target=outputs/pages
mkdir -p "$target/demo"
node_modules/.bin/esbuild showcase/main.tsx --bundle --minify --external:'*.ttf' --define:process.env.NODE_ENV='"production"' --outfile="$target/desk.js"
cp showcase/index.html public/icon.svg public/fonts/plus-jakarta-sans.ttf public/fonts/OFL-Plus-Jakarta-Sans.txt LICENSE "$target/"
sed 's|href="\./|href="../|g;s|src="\./|src="../|g' showcase/index.html > "$target/demo/index.html"
touch "$target/.nojekyll"
