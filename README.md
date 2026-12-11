# ArcLink mod catalog

ArcLink reads `catalog.json` from this repo. The headset Store tab lists the mods for the games installed on the PC.

## Add a mod
Add an entry under the game's Steam app id in `mods`, with a direct https download link and the file's SHA-256:

    { "id": "my-mod", "name": "My Mod", "description": "What it does.", "url": "https://...", "sha256": "...", "install": "bepinex-plugin" }

Or list a GitHub project under `repos` and ArcLink finds its newest release itself:

    { "id": "my-mod", "repo": "owner/name", "asset": "\\.zip$", "name": "My Mod", "description": "What it does." }

`include` can list other catalogs (raw.githubusercontent.com links).

## Rules
Cheat menus and mods that give an unfair advantage in online games are not listed and ArcLink refuses to install them.
Games with EasyAntiCheat or BattlEye are refused.
