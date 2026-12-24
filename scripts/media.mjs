import fs from "node:fs/promises";
const API = process.env.MODRINTH_API || "https://api.modrinth.com/v2/user/MoonPlayTeam/projects";
const key = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const headers = { "User-Agent": "MoonPlayTeam-site" };
async function save(url, name) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  const file = `${name}.${new URL(url).pathname.split(".").pop()}`;
  await fs.writeFile(`public/media/${file}`, Buffer.from(await r.arrayBuffer()));
  return `/media/${file}`;
}
try {
  const r = await fetch(API, { headers });
  if (!r.ok) throw new Error(`Modrinth: ${r.status}`);
  await fs.mkdir("public/media", { recursive: true });
  const out = {};
  for (const p of await r.json()) {
    const k = key(p.title), m = { url: `https://modrinth.com/project/${p.slug}`, text: p.description, gallery: [] };
    if (p.icon_url) m.icon = await save(p.icon_url, `${k}-icon`);
    const shots = [...(p.gallery ?? [])].sort((a, b) => b.featured - a.featured).slice(0, 6);
    for (const [i, g] of shots.entries()) m.gallery.push(await save(g.url, `${k}-${i}`));
    out[k] = m;
  }
  await fs.writeFile("lib/media.json", JSON.stringify(out, null, 1));
  console.log("Modrinth media:", Object.keys(out).join(", "));
} catch (e) { console.warn("Media not updated:", e.message); }
