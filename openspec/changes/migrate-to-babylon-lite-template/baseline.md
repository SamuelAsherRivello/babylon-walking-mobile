# Current game baseline

The baseline was observed in a browser against the existing game before the
renderer migration. Desktop showed a portrait viewport on a dark background,
with a red and white player cube, textured green ground, a tree, ground-zone
labels and shadows. The production HUD showed the version, title, level,
score and inventory; Move, Jump and Shoot controls appeared at the bottom.
The separate diagnostics panels appeared to the right of the viewport.

A portrait-size browser viewport also displayed the game and controls. The
checked-in local environment supplies `v0.05.8` and no download-size value.
Published releases supply the optional artifact size through the same
environment metadata. Keyboard movement, camera orbit, actions, touch input,
quest progression and the world-space progress visual need side-by-side
behavior checks during the migration.
