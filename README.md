# ArcLink mod catalog

ArcLink reads `catalog.json` from this repo. The headset Store tab lists the mods for the games installed on the PC.

## What is listed
Gorilla Tag mods come from the Thunderstore community. Each one was read before it was added. `tools/refresh.js` (run daily by GitHub Actions) updates the versions and hashes. Mod menus and cheats are not listed.

## Add a mod
Add an entry under the game's Steam app id in `mods`, with a direct https download link and the file's SHA-256:

    { "id": "my-mod", "name": "My Mod", "description": "What it does.", "url": "https://...", "sha256": "...", "install": "bepinex-plugin" }

Or list a GitHub project under `repos` and ArcLink finds its newest release itself:

    { "id": "my-mod", "repo": "owner/name", "asset": "\\.zip$", "name": "My Mod", "description": "What it does." }

`include` can list other catalogs (raw.githubusercontent.com links).

## Rules
Cheat menus and mods that give an unfair advantage in online games are not listed and ArcLink refuses to install them.
Games with EasyAntiCheat or BattlEye are refused.
