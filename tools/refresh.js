// Refreshes catalog.json from Thunderstore: for each mod listed under "thunderstore" it takes the newest version,
// downloads it and records the link and SHA-256. Only mods listed here are ever offered (each was read first).
const fs = require('fs'), cr = require('crypto');
const c = JSON.parse(fs.readFileSync('catalog.json', 'utf8'));
(async () => {
  for (const [appid, g] of Object.entries(c.games)) {
    if (!g.thunderstore) continue;
    const list = await (await fetch(`https://thunderstore.io/c/${g.thunderstore.community}/api/v1/package/`, { headers: { 'User-Agent': 'arclink-catalog' } })).json();
    for (const m of g.mods) {
      const p = list.find(x => x.full_name === m.ts); if (!p || p.is_deprecated) continue;
      const v = p.versions[0], url = v.download_url;
      if (url === m.url) continue;
      const data = Buffer.from(await (await fetch(url)).arrayBuffer());
      m.url = url; m.sha256 = cr.createHash('sha256').update(data).digest('hex'); m.description = v.description.replace(/\s+/g, ' ').slice(0, 140);
      console.log('updated', m.ts, v.version_number);
    }
  }
  fs.writeFileSync('catalog.json', JSON.stringify(c, null, 2) + '\n');
})();
