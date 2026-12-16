#!/bin/sh
# Makes the small gallery pictures on macOS. Run from the repository root.
grep '^img' docs/showcase.toml | cut -d'"' -f2 | while read -r f; do
    sips -s format jpeg -s formatOptions 78 --resampleWidth 900 "docs/src/assets/img/$f" --out "docs/src/assets/thumbs/${f%.png}.jpg" >/dev/null
done
