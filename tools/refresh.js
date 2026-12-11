// Refreshes catalog.json: Thunderstore mods ("ts") and GitHub release mods ("gh"). Only mods already listed are updated.
// A new mod is added by hand after its files are read. A refreshed file with a Discord webhook or process launch is rejected.
const fs = require('fs'), cr = require('crypto');
const c = JSON.parse(fs.readFileSync('catalog.json', 'utf8'));
const bad = /discord(app)?\.com\/api\/webhooks|ProcessStartInfo|powershell|WebClient/i;
const text = b => b.toString('latin1') + b.toString('utf16le');
async function get(url) { const r = await fetch(url, { headers: { 'User-Agent': 'arclink-catalog' } }); if (!r.ok) throw new Error(url + ' ' + r.status); return r; }
(async () => {
  for (const g of Object.values(c.games)) for (const m of g.mods || []) {
    try {
      let url, desc;
      if (m.ts) { const list = await (await get(`https://thunderstore.io/c/${g.thunderstore.community}/api/v1/package/`)).json(); const p = list.find(x => x.full_name === m.ts); if (!p || p.is_deprecated) continue; url = p.versions[0].download_url; desc = p.versions[0].description; }
      else if (m.gh) { const rel = await (await get(`https://api.github.com/repos/${m.gh.repo}/releases/latest`)).json(); const a = (rel.assets || []).find(x => x.name === m.gh.asset); if (!a) continue; url = a.browser_download_url; }
      else continue;
      if (url === m.url) continue;
      const data = Buffer.from(await (await get(url)).arrayBuffer());
      if (bad.test(text(data))) { console.log('REJECTED', m.id, 'new version has a webhook or launches programs'); continue; }
      m.url = url; m.sha256 = cr.createHash('sha256').update(data).digest('hex'); if (desc) m.description = desc.replace(/\s+/g, ' ').slice(0, 140);
      console.log('updated', m.id);
    } catch (e) { console.log('skipped', m.id, e.message); }
  }
  fs.writeFileSync('catalog.json', JSON.stringify(c, null, 2) + '\n');
})();
