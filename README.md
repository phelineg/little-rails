# Little Rails

[Play Little Rails](https://phelineg.github.io/little-rails/) · [Driving guide and credits](work/README.md)

Choose from 16 routes, including three imaginary park rides. In France, try the TGV to Nantes, the Eurostar to London or the red mountain train down to Chamonix. Open the doors, welcome passengers, make announcements and look for animals along the tracks. The train stops automatically at each station.

On iPad, open the game in Safari, tap **Share**, then **Add to Home Screen**. Leave **Open as Web App** enabled if offered.

## Building

Run `python build_pages.py` from the repository root with Python 3. It builds the standalone game in `outputs/Little Rails.html` and refreshes the GitHub Pages site in `docs/`. Commit the updated site alongside the source. GitHub Pages serves the `docs/` folder on `main`.

The source and Blender file are in `work/`. For the ZIP-specific commands in the driving guide, use `work/` in place of `src/` and `work/map/` for the map tools. The game includes the exported models, maps and announcements, so a regular build needs no asset downloads.

## Credits

Little Rails is an independent family project. The train designs and shortened journeys are playful interpretations. Railway names and branding belong to their respective owners. No railway operator sponsors this game.

Map data comes from [Natural Earth](https://www.naturalearthdata.com/) and [world-atlas](world-atlas-LICENSE.txt). The [flag-icons](https://github.com/lipis/flag-icons) license is included in the game. The announcements use synthetic speech generated with Google Translate.
