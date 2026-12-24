import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
const BASE = (process.env.GITBOOK_URL || "https://moonplay-team.gitbook.io/moonplay-team").replace(/\/$/, "");
const OUT = "content/docs", IMG = "public/docs-assets";
if (process.argv.includes("--if-missing") && (await fs.stat(`${OUT}/meta.json`).catch(() => null))) process.exit(0);

const get = async (url) => {
  for (let i = 1; ; i++) {
    const r = await fetch(url).catch((e) => ({ ok: false, status: e.message }));
    if (r.ok) return r;
    if (i === 3) throw new Error(`${r.status} ${url}`);
    await new Promise((s) => setTimeout(s, 1000 * i));
  }
};
const index = await (await get(`${BASE}/llms.txt`)).text();
const stack = [], nodes = [];
for (const line of index.split("\n")) {
  const m = line.match(/^( *)- \[((?:\\.|[^\]\\])*)\]\(([^)]+)\)/);
  if (!m) continue;
  const [, ind, title, url] = m;
  const group = url.endsWith("/llms.txt");
  const rel = new URL(url).pathname.replace(new URL(BASE).pathname + "/", "").replace(/(\/llms\.txt|\.md)$/, "");
  const n = { title: title.replace(/\\(.)/g, "$1"), url, group, rel, children: [] };
  while (stack.length && stack.at(-1).ind >= ind.length) stack.pop();
  (stack.at(-1)?.n.children ?? nodes).push(n);
  stack.push({ ind: ind.length, n });
}
const all = (list) => list.flatMap((n) => [n, ...all(n.children)]);
const pages = all(nodes).filter((n) => !n.group);
if (!pages.length) throw new Error("No pages found in llms.txt");
const home = pages[0];
const route = new Map(pages.map((p) => [p.rel, p === home ? "/docs/" : `/docs/${p.rel}/`]));

const failed = [], unknown = new Set(), assets = new Map();
async function asset(url) {
  if (!assets.has(url)) {
    try {
      const r = await get(url);
      const type = r.headers.get("content-type") || "";
      if (type.includes("text/html")) throw new Error("not a file");
      const ext = { "image/png": ".png", "image/jpeg": ".jpg", "image/gif": ".gif", "image/webp": ".webp", "image/svg+xml": ".svg" }[type.split(";")[0]] ?? path.extname(new URL(url).pathname);
      const name = crypto.createHash("sha1").update(url).digest("hex").slice(0, 12) + ext;
      await fs.writeFile(`${IMG}/${name}`, Buffer.from(await r.arrayBuffer()));
      assets.set(url, `/docs-assets/${name}`);
    } catch (e) { failed.push(`${url}: ${e.message}`); assets.set(url, url); }
  }
  return assets.get(url);
}
function link(href, page) {
  if (href.startsWith("#") || href.startsWith("mailto:")) return href;
  const u = new URL(href.replaceAll("&amp;", "&"), page.url);
  if (!u.href.startsWith(BASE)) return u.href;
  const rel = u.pathname.slice(new URL(BASE).pathname.length + 1).replace(/\.md$|\/$/g, "");
  const to = rel === "" ? "/docs/" : route.get(rel);
  return to ? to + u.hash : u.href;
}
const attr = (s, k) => s.match(new RegExp(`${k}="<?([^">]*)>?"`))?.[1];
function blocks(md) {
  const out = [];
  let hint = false;
  for (let line of md.split("\n")) {
    line = line.replace(/\{%\s*(\w[\w-]*)(.*?)%\}/g, (all, tag, args) => {
      if (tag === "hint") { hint = true; return `\u0000`; }
      if (tag === "endhint") { hint = false; return `\u0000`; }
      if (tag === "embed" || tag === "content-ref") { const u = attr(args, "url"); return u ? `[${u}](${u})` : ""; }
      if (tag === "file") { const u = attr(args, "src"); return u ? `[Download file](${u})` : ""; }
      if (tag === "tab") return `**${attr(args, "title") ?? ""}**`;
      if (tag === "endcontent-ref") return "\u0001";
      if (!/^(end)?(tabs|tab|stepper|step|code|columns|column|embed|file)$/.test(tag)) unknown.add(tag);
      return "";
    });
    if (line.includes("\u0001")) { while (out.length && !out.at(-1).includes("](")) out.pop(); continue; }
    if (line.includes("\u0000")) { out.push(""); line = line.replaceAll("\u0000", ""); if (!line) continue; }
    out.push(hint ? `> ${line}` : line);
  }
  return out.join("\n");
}
async function convert(page) {
  let md = await (await get(page.url)).text();
  md = md.replace(/^(> .*(llms\.txt|Markdown versions).*\n)+/m, "").replace(/\n(---\s*\n+)?#+ Agent Instructions[\s\S]*$/i, "");
  const title = md.match(/^# (.+)$/m)?.[1] ?? page.title;
  md = blocks(md.replace(/^# .+\n/m, ""));
  // images (Markdown and HTML) and attached files
  const re = /(!\[[^\]]*\]\(|<img[^>]*?\ssrc=["']|\[Download file\]\()(<[^>]+>|(?:\\.|\([^()\s]*\)|[^()\s"'\\])+)/g;
  const found = [...md.matchAll(re)];
  for (const m of found) {
    const src = m[2].replace(/^<|>$/g, "").replace(/\\(.)/g, "$1").replaceAll("&amp;", "&");
    md = md.replace(m[0], `${m[1]}${await asset(new URL(src, page.url).href)}`);
  }
  md = md.replace(/(?<!!)(\]\()(<[^>]+>|(?:\\.|\([^()\s]*\)|[^()\s\\])+)/g, (a, p, h) => h.startsWith("/docs-assets/") ? a : p + link(h.replace(/^<|>$/g, "").replace(/\\(.)/g, "$1"), page))
    .replace(/(<a[^>]*?\shref=")([^"]+)/g, (a, p, h) => p + link(h, page));
  return `---\ntitle: ${JSON.stringify(title.replace(/\\(.)/g, "$1"))}\n---\n\n${md.trim()}\n`;
}
await fs.rm(OUT, { recursive: true, force: true });
await fs.rm(IMG, { recursive: true, force: true });
await fs.mkdir(IMG, { recursive: true });
const docs = [];
for (const p of pages) {
  const nested = p.children.length;
  const file = p === home ? "index" : nested ? `${p.rel}/index` : p.rel;
  docs.push([`${OUT}/${file}.md`, await convert(p)]);
}
const write = async (f, s) => { await fs.mkdir(path.dirname(f), { recursive: true }); await fs.writeFile(f, s); };
for (const [f, s] of docs) await write(f, s);
const name = (n) => (n === home ? "index" : n.rel.split("/").at(-1));
for (const n of all(nodes).filter((n) => n.children.length))
  await write(`${OUT}/${n.rel}/meta.json`, JSON.stringify({ title: n.title, pages: [...(n.group ? [] : ["index"]), ...n.children.map(name)] }));
console.log(`Imported ${docs.length}/${pages.length} pages, ${[...assets].filter(([a, b]) => a !== b).length} files.`);
if (unknown.size) console.warn("Unconverted GitBook blocks (text kept):", [...unknown].join(", "));
if (failed.length) { console.error("Failed downloads:\n" + failed.join("\n")); process.exit(1); }
// written last: marks a complete import
await write(`${OUT}/meta.json`, JSON.stringify({ pages: nodes.map(name) }));
