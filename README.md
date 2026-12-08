# journeysadrift.github.io

Companion site for the ADRIFT VRChat world, built by GitHub Pages with Jekyll.

- `_layouts/default.html`: shared page chrome (tickers, header, sidebar, footer, share tags).
- `_data/nav.yml`: menu items. `_data/links.yml`: Discord, YouTube, Patreon and PayPal links.
- `_data/areas.yml`: world area names shown on the home page and its ticker. One line per area.
- `_data/worlds.yml`: every world on the WORLDS page, grouped into sections. Add a world by copying an entry.
- `assets/sprites/`: 16x16 pixel sprites. `_data/sprites.yml` sets the sprite strip under the top ticker.
- Each page (`index.html`, `about.html`, ...) sets its ticker text, heading, header sprite and sidebar status in the front matter at the top, then holds only its own content.
- Page scripts live in `js/`. Shared behaviour is in `site.js`, styles in `styles.css`.
- After changing `styles.css` or any script, bump `asset_version` in `_config.yml` so visitors get the new files.
- `adrift/` holds the text files the VRChat world loads. Jekyll copies them unchanged.

Local preview: `jekyll serve`, then open http://localhost:4000.
