#!/usr/bin/env node
// lookup.mjs — junta sinais externos de genero para as faixas de um episodio.
//
// Uso:
//   node scripts/lookup.mjs [--from N] [--all] [--limit K]
//
//   --from N   so episodios >= N
//   --all      todas as faixas extraidas (default: apenas as ainda sem genero)
//   --limit K  no maximo K faixas
//
// Fontes, da mais fraca para a mais forte:
//   1. Deezer  — genero do album (grosso: "Electro", "Dance")
//   2. MusicBrainz — tags do artista (so artistas grandes aparecem)
//   3. YouTube — canal/selo do upload (o selo entrega o genero:
//      Night Bass = bass house, WAKAAN = dubstep, Scantraxx = hardstyle...)
//   4. SoundCloud — campo `genre` + `tags` do proprio uploader (o melhor sinal
//      para musica underground: "Drum & Bass", "Dubstep", "Hard Techno"...)
//
// Grava out/lookup.json e imprime um resumo. NAO classifica: quem escreve o
// genero no cache e `hato.mjs set`.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = path.join(ROOT, "out");
const UA = { "User-Agent": "hato-tracklist/0.1 (local use)" };
const YTDLP = process.platform === "win32" ? "yt-dlp.exe" : "yt-dlp";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const argv = process.argv.slice(2);
const arg = (name, dflt) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : dflt;
};
const flag = (name) => argv.includes(`--${name}`);
const from = Number(arg("from", 0));
const limit = Number(arg("limit", 0));

function episodeFiles() {
  const dir = path.join(OUT, "episodes");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => /^HCDS-\d+\.json$/.test(f))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
    .filter((e) => e.n >= from)
    .sort((a, b) => a.n - b.n);
}

function targets() {
  const cacheFile = path.join(ROOT, "data", "classifications.json");
  const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, "utf8")) : {};
  const key = (t) => `${norm(t.artist)}|${norm(t.title)}`;
  const rows = [];
  for (const ep of episodeFiles()) {
    for (const t of ep.tracks || []) {
      if (t.kind !== "track") continue;
      if (!flag("all") && cache[key(t)]?.genre) continue;
      rows.push({ n: ep.n, ts: t.ts, artist: t.artist, title: t.title, track: `${t.artist} - ${t.title}` });
    }
  }
  return limit ? rows.slice(0, limit) : rows;
}

const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();

function ytSearch(query) {
  const res = spawnSync(YTDLP, ["--skip-download", "--no-warnings", "-I", "1:3", "--print", "%(channel)s\t%(title)s\t%(description).260s", `ytsearch3:${query}`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return (res.stdout || "").split(/\r?\n/).filter((l) => l.includes("\t")).map((l) => {
    const [channel, title, ...rest] = l.split("\t");
    return { channel: channel.trim(), title: title.trim(), desc: rest.join("\t").replace(/\s+/g, " ").slice(0, 200) };
  });
}

function scSearch(query) {
  const res = spawnSync(YTDLP, ["--skip-download", "--no-warnings", "--flat-playlist", "-I", "1:5", "--print", "%(uploader)s\t%(title)s\t%(genre)s\t%(tags)s", `scsearch5:${query}`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return (res.stdout || "").split(/\r?\n/).filter((l) => l.includes("\t")).map((l) => {
    const [uploader, title, genre, tags] = l.split("\t");
    return { uploader: (uploader || "").trim(), title: (title || "").trim(), genre: (genre || "").trim(), tags: (tags || "").trim() };
  });
}

async function deezer(track) {
  try {
    const j = await (await fetch("https://api.deezer.com/search?q=" + encodeURIComponent(track) + "&limit=1", { headers: UA })).json();
    const hit = (j.data || [])[0];
    if (!hit) return "";
    const a = await (await fetch(`https://api.deezer.com/album/${hit.album?.id}`, { headers: UA })).json();
    return (a.genres?.data || []).map((g) => g.name).join("/");
  } catch { return ""; }
}

async function musicbrainz(artist) {
  if (!artist) return "";
  try {
    const j = await (await fetch("https://musicbrainz.org/ws/2/artist/?query=" + encodeURIComponent(`artist:"${artist}"`) + "&fmt=json&inc=tags&limit=1", { headers: UA })).json();
    const t = j.artists?.[0]?.tags || [];
    return t.sort((x, y) => y.count - x.count).slice(0, 5).map((v) => v.name).join(",");
  } catch { return ""; }
}

const rows = targets();
if (!rows.length) { console.log("nada para consultar"); process.exit(0); }

const out = [];
for (const r of rows) {
  const clean = r.track.replace(/\s*\[[^\]]*\]\s*$/, "").replace(/\s*-\s*(Club Mix|Radio Edit|Official.*)$/i, "");
  const firstArtist = (r.artist || "").split(/\s*(?:,|&|feat\.?|ft\.?)\s*/i)[0].trim();
  const sc = scSearch(clean);
  const yt = ytSearch(clean);
  const dz = await deezer(clean);
  await sleep(150);
  const mb = await musicbrainz(firstArtist);
  await sleep(1000);
  const rec = { n: r.n, ts: r.ts, track: r.track, sc, yt, deezer: dz || "", mb: mb || "" };
  out.push(rec);
  console.log(`\n## HCDS ${r.n} ${r.ts} ${r.track}`);
  for (const s of sc) console.log(`   sc[${s.genre || "-"}] ${s.uploader} :: ${s.title} :: ${s.tags}`);
  for (const y of yt.slice(0, 2)) console.log(`   yt[${y.channel}] ${y.title} :: ${y.desc}`);
  if (dz) console.log(`   deezer=${dz}`);
}

fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, "lookup.json");
const prev = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
const byKey = new Map(prev.map((p) => [`${p.n}|${p.ts}`, p]));
for (const rec of out) byKey.set(`${rec.n}|${rec.ts}`, rec);
fs.writeFileSync(file, JSON.stringify([...byKey.values()].sort((a, b) => b.n - a.n || a.ts.localeCompare(b.ts)), null, 2) + "\n", "utf8");
console.log(`\n${out.length} faixas consultadas -> out/lookup.json`);
