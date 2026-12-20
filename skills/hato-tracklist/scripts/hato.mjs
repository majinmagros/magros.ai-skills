#!/usr/bin/env node
// hato.mjs — tracklists do HATO's Crate Digging Show (HCDS) + filtro por genero.
//
// Comandos:
//   list      [--from N] [--limit K]            lista episodios HCDS (n, videoId, titulo)
//   extract   [--from N] [--episodes 206,207]   extrai tracklist de cada episodio -> out/episodes/HCDS-<n>.json
//              [--comments] [--force]           --comments: cai para o comentario fixado quando o video nao tem tracklist na descricao
//   pending   [--from N]                        faixas ainda sem genero no cache (para o agente classificar)
//   set       --track "Artista - Faixa" --genre dnb|dubstep|other [--confidence high|medium|low] [--note "..." ] [--source "..."]
//   classify  [--from N] [--genres dnb,dubstep] [--include-other] [--strict]
//                                               aplica seed + cache, imprime markdown e grava out/report.md
//
// Sem dependencias externas. Requer `yt-dlp` no PATH.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DATA = path.join(ROOT, "data");
const OUT = path.join(ROOT, "out");
const CHANNEL = "https://www.youtube.com/@hato.dj";
const EPISODES_JSON = path.join(OUT, "episodes.json");
const SEED_FILE = path.join(DATA, "genres.seed.json");
const CACHE_FILE = path.join(DATA, "classifications.json");
const GENRE_INPUTS = {
  dnb: ["dnb", "drum and bass", "drum & bass", "drum n bass", "drum'n'bass", "d&b", "drum-and-bass"],
  dubstep: ["dubstep", "dub", "riddim", "tearout"],
  other: ["other"],
};
const GENRE_LABEL = { dnb: "Drum'n Bass", dubstep: "Dubstep", other: "outro", unknown: "nao classificado" };

// ---------------------------------------------------------------- utilidades

function die(msg) {
  console.error(msg);
  process.exit(1);
}

function args(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) { out[key] = next; i++; }
      else out[key] = true;
    } else out._.push(a);
  }
  return out;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n", "utf8");
}

function ytdlp(argv, { json = false } = {}) {
  const bin = process.platform === "win32" ? "yt-dlp.exe" : "yt-dlp";
  const full = [...argv];
  if (json) full.push("--dump-single-json");
  try {
    const raw = execFileSync(bin, full, { encoding: "utf8", maxBuffer: 512 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
    return json ? JSON.parse(raw) : raw;
  } catch (err) {
    if (err.code === "ENOENT") {
      die(
        `${bin} nao encontrado no PATH.\n` +
        "Instale:\n" +
        "  winget install yt-dlp      (Windows)\n" +
        "  brew install yt-dlp        (macOS)\n" +
        "  pipx install yt-dlp        (Linux)\n" +
        "Depois reabra o terminal para o PATH atualizar.\n" +
        "Comandos sobre dados ja extraidos (pending/set/classify) funcionam offline."
      );
    }
    const e = new Error(String(err.stdout || err.message).slice(0, 400));
    e.status = err.status;
    e.stdout = err.stdout;
    throw e;
  }
}

const norm = (s) => (s || "")
  .toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/&/g, " and ")
  .replace(/[^a-z0-9]+/g, " ")
  .trim();

const cacheKey = (t) => `${norm(t.artist)}|${norm(t.title)}`;

// ------------------------------------------------------------------ parsing

function section(text) {
  if (!text) return "";
  const marker = text.search(/\*\*\*?\s*TRACKLIST\s*\*\*\*?/i);
  if (marker < 0) return text;
  const after = text.slice(marker).split("\n");
  after.shift();
  const lines = [];
  for (const line of after) {
    if (/^\s*\*\*\*/.test(line)) break;          // proxima secao (*** SOCIALS ***, *** PLAYLISTS ***...)
    if (/^\s*#\w/.test(line)) break;              // hashtags finais
    lines.push(line);
  }
  return lines.join("\n");
}

const TS = /^(\d{1,3}:\d{2}(?::\d{2})?)\s*[-–—]\s*(.+)$/;

export function parseTracklist(text) {
  const body = section(text);
  const tracks = [];
  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    const m = line.match(TS);
    if (!m) continue;
    const ts = m[1];
    let rest = m[2]
      .replace(/\s*\(?\d?Submitted by:[^\n]*$/i, "")   // (Submitted by: ...) e a variante sem parenteses
      .replace(/\s*\(\s*\)\s*$/, "")
      .trim();
    if (!rest) continue;
    if (/\(moment\)|special guest|top comment/i.test(rest)) {
      // "Top Comment(s) Of The Week (Moment) - Artista - Faixa" e uma faixa real
      // que o HATO tocou (as vezes dubstep/dnb), entao vale classificar tambem.
      const embedded = rest.replace(/^.*?\(moment\)\s*-?\s*/i, "").trim();
      const inner = embedded.match(/^(.+?)\s[-–—]\s(.+)$/);
      if (inner) {
        tracks.push({ ts, artist: inner[1].trim(), title: inner[2].trim(), kind: "track", moment: true, raw: line });
      } else {
        tracks.push({ ts, artist: "", title: embedded || rest, kind: "moment", raw: line });
      }
      continue;
    }
    const cut = rest.search(/\s[-–—]\s/);
    const artist = cut > 0 ? rest.slice(0, cut).trim() : "";
    const title = cut > 0 ? rest.slice(cut + 3).trim() : rest;
    tracks.push({ ts, artist, title, kind: "track", raw: line });
  }
  return tracks;
}

function parseEpisodeNumber(title) {
  const m = (title || "").match(/HCDS\s*#?\s*(\d{1,4})/i);
  return m ? Number(m[1]) : null;
}

// --------------------------------------------------------------- yt-dlp ops

function listEpisodes({ from = 0, limit = 0 } = {}) {
  const cached = readJson(EPISODES_JSON, null);
  let rows;
  if (cached && cached.length) {
    rows = cached;
  } else {
    const raw = ytdlp(["--flat-playlist", "--print", "%(id)s\t%(title)s", CHANNEL + "/videos"]);
    rows = raw.split(/\r?\n/).map((line) => {
      const [videoId, ...rest] = line.split("\t");
      const title = rest.join("\t").trim();
      const n = parseEpisodeNumber(title);
      return videoId && n ? { n, videoId, title, url: `https://www.youtube.com/watch?v=${videoId}` } : null;
    }).filter(Boolean);
    rows.sort((a, b) => b.n - a.n);
    writeJson(EPISODES_JSON, rows);
  }
  const filtered = rows.filter((r) => r.n >= from);
  return limit ? filtered.slice(0, limit) : filtered;
}

function fetchComments(videoId) {
  const stamp = path.join(OUT, `.comments-${videoId}`);
  const info = ytdlp([
    "--skip-download", "--write-info-json", "--write-comments",
    "--extractor-args", "youtube:comment_sort=top;max_comments=60,all,0,0",
    "-o", path.join(OUT, "%(id)s"), "--no-warnings",
    `https://www.youtube.com/watch?v=${videoId}`,
  ], {});
  const file = path.join(OUT, `${videoId}.info.json`);
  const data = readJson(file, {});
  fs.rmSync(stamp, { force: true });
  const comments = (data.comments || []).map((c) => c.text || c.parent || "");
  return comments;
}

function fetchDescription(videoId) {
  const raw = ytdlp(["--skip-download", "--no-warnings", "--print", "%(id)s\t%(title)s\t%(description)s", `https://www.youtube.com/watch?v=${videoId}`]);
  const [id, ...rest] = raw.split("\t");
  const joined = rest.join("\t");
  const idx = joined.indexOf("\t");
  return { videoId: id.trim(), title: joined.slice(0, idx).trim(), description: joined.slice(idx + 1) };
}

function extractEpisode(ep, { comments = false, force = false } = {}) {
  const file = path.join(OUT, "episodes", `HCDS-${ep.n}.json`);
  if (!force && fs.existsSync(file)) return readJson(file);
  const meta = fetchDescription(ep.videoId);
  let tracks = parseTracklist(meta.description);
  let source = "description";
  const real = tracks.filter((t) => t.kind === "track");
  if (comments && real.length === 0) {
    for (const text of fetchComments(ep.videoId)) {
      const found = parseTracklist(text).filter((t) => t.kind === "track");
      if (found.length > real.length) { tracks = found; source = "comment"; }
      if (found.length >= 5) break;
    }
  }
  const data = { n: ep.n, videoId: ep.videoId, title: meta.title || ep.title, url: ep.url, source, tracks };
  writeJson(file, data);
  return data;
}

// --------------------------------------------------------------- classificacao

function seedIndex() {
  const seed = readJson(SEED_FILE, { dnb: [], dubstep: [] });
  const index = new Map();
  for (const genre of ["dnb", "dubstep"]) {
    for (const artist of seed[genre] || []) index.set(norm(artist), genre);
  }
  return index;
}

// Cache lido uma vez por processo: `guess` roda por faixa (e duas vezes em
// renderReport), entao reler o arquivo a cada faixa e I/O O(n) evitavel.
let classificationCacheData = null;
function classificationCache() {
  if (classificationCacheData === null) classificationCacheData = readJson(CACHE_FILE, {});
  return classificationCacheData;
}

function guess(track, seed) {
  const hit = classificationCache()[cacheKey(track)];
  if (hit?.genre) return { genre: hit.genre, confidence: hit.confidence || "media", via: hit.source || "cache", note: hit.note };

  const artists = (track.artist || "").split(/\s*(?:,|&|\bfeat\.?\b|\bft\.?\b|\bx\b|\/|\+)\s*/i).map((s) => s.trim()).filter(Boolean);
  for (const a of [track.artist, ...artists]) {
    const g = seed.get(norm(a));
    if (g) return { genre: g, confidence: "media", via: "artista conhecido" };
  }

  const hay = norm(`${track.artist} ${track.title}`);
  if (/\b(dnb|drum and bass|drum n bass|neurofunk|liquid funk|jump up)\b/.test(hay)) return { genre: "dnb", confidence: "alta", via: "palavra-chave" };
  if (/\b(dubstep|riddim|tearout)\b/.test(hay)) return { genre: "dubstep", confidence: "alta", via: "palavra-chave" };

  return { genre: "unknown", confidence: "baixa", via: "-" };
}

function parseGenresArg(value) {
  if (!value || value === true) return ["dnb", "dubstep"];
  const list = String(value).split(",").map((s) => norm(s)).filter(Boolean);
  const out = new Set();
  for (const item of list) {
    for (const [genre, aliases] of Object.entries(GENRE_INPUTS)) {
      if (aliases.includes(item) || item === genre) out.add(genre);
    }
  }
  if (!out.size) die(`genero invalido: ${value} (use dnb, dubstep ou other)`);
  return [...out];
}

function renderReport(episodes, genres, { includeOther = false, strict = false } = {}) {
  const seed = seedIndex();
  const lines = [];
  const pending = [];
  let total = 0, kept = 0;
  for (const ep of episodes) {
    const rows = [];
    for (const t of ep.tracks) {
      if (t.kind !== "track") continue;
      total++;
      const g = guess(t, seed);
      const keep = genres.includes(g.genre) || (includeOther && g.genre === "other");
      if (g.genre === "unknown") pending.push({ n: ep.n, ts: t.ts, artist: t.artist, title: t.title });
      if (!keep || (strict && g.confidence === "baixa")) continue;
      kept++;
      const link = `https://www.youtube.com/watch?v=${ep.videoId}&t=${tsToSeconds(t.ts)}s`;
      rows.push(`| ${t.ts} | [${escapePipe(t.artist || "?")}](${link}) | ${escapePipe(t.title)} | ${GENRE_LABEL[g.genre]} | ${g.confidence} |`);
    }
    if (!rows.length) continue;
    lines.push(`\n### HCDS ${ep.n} — [${escapePipe(ep.title)}](${ep.url})`, "", "| Tempo | Artista | Faixa | Genero | Confianca |", "|---|---|---|---|---|", ...rows);
  }
  const head = [`# HATO HCDS — filtro ${genres.map((g) => GENRE_LABEL[g]).join(" + ")}`, "", `${kept} de ${total} faixas (${episodes[0]?.n ? `HCDS ${Math.min(...episodes.map((e) => e.n))} a ${Math.max(...episodes.map((e) => e.n))}` : "-"}).`];
  if (pending.length) {
    head.push("", `> ${pending.length} faixas ainda sem genero no cache. Rode \`hato.mjs pending\` e classifique com \`hato.mjs set\` para entrarem no relatorio.`);
  }
  return { markdown: [...head, ...lines].join("\n") + "\n", pending, kept, total };
}

function tsToSeconds(ts) {
  const parts = ts.split(":").map(Number);
  while (parts.length < 3) parts.unshift(0);
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
}

const escapePipe = (s) => String(s).replace(/\|/g, "\\|");

// --------------------------------------------------------------------- main

const cmd = process.argv[2];
const opt = args(process.argv.slice(3));
const from = opt.from ? Number(opt.from) : 0;
const limit = opt.limit ? Number(opt.limit) : 0;

async function main() {
  if (!cmd || cmd === "help" || cmd === "--help") {
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 22).join("\n"));
    return;
  }

  if (cmd === "list") {
    const rows = listEpisodes({ from, limit });
    for (const r of rows) console.log(`HCDS ${r.n}\t${r.videoId}\t${r.title}`);
    console.log(`\n${rows.length} episodios (a partir de HCDS ${from || "inicio"})`);
    return;
  }

  if (cmd === "extract") {
    fs.mkdirSync(path.join(OUT, "episodes"), { recursive: true });
    let episodes = listEpisodes({ from });
    if (opt.episodes && opt.episodes !== true) {
      const wanted = String(opt.episodes).split(",").map((s) => Number(s.trim()));
      episodes = episodes.filter((e) => wanted.includes(e.n));
    }
    if (!episodes.length) die("nenhum episodio encontrado para o filtro");
    for (const ep of episodes) {
      try {
        const data = extractEpisode(ep, { comments: !!opt.comments, force: !!opt.force });
        const tracks = data.tracks.filter((t) => t.kind === "track").length;
        console.log(`HCDS ${data.n}: ${tracks} faixas via ${data.source} (${data.videoId})`);
      } catch (e) {
        console.log(`HCDS ${ep.n}: ERRO ${e.message}`);
      }
      if (episodes.length > 3) await sleep(1200);
    }
    return;
  }

  if (cmd === "pending") {
    const directions = listEpisodes({ from });
    const seed = seedIndex();
    const seen = new Set();
    for (const ep of directions) {
      const file = path.join(OUT, "episodes", `HCDS-${ep.n}.json`);
      if (!fs.existsSync(file)) continue;
      const data = readJson(file, null);
      for (const t of data.tracks || []) {
        if (t.kind !== "track") continue;
        const g = guess(t, seed);
        if (g.genre !== "unknown") continue;
        const k = cacheKey(t);
        if (seen.has(k)) continue;
        seen.add(k);
        console.log(`HCDS ${data.n}\t${t.ts}\t${t.artist || "?"} - ${t.title}`);
      }
    }
    if (!seen.size) console.log("nada pendente — tudo classificado");
    return;
  }

  if (cmd === "set") {
    if (!opt.track || !opt.genre) die('uso: hato.mjs set --track "Artista - Faixa" --genre dnb|dubstep|other [--confidence high|medium|low]');
    const genre = parseGenresArg(opt.genre)[0];
    // Mesmo separador do parseTracklist (" - ", " – ", " — "): se divergir,
    // a chave gravada no cache nunca casa com a faixa extraida.
    const ti = String(opt.track).search(/\s[-–—]\s/);
    const artist = ti > 0 ? String(opt.track).slice(0, ti).trim() : "";
    const title = ti > 0 ? String(opt.track).slice(ti + 3).trim() : String(opt.track);
    const cache = classificationCache();
    const key = cacheKey({ artist, title });
    cache[key] = {
      artist, title, genre,
      confidence: opt.confidence && opt.confidence !== true ? String(opt.confidence) : "alta",
      source: opt.source && opt.source !== true ? String(opt.source) : "manual",
      note: opt.note && opt.note !== true ? String(opt.note) : undefined,
      at: new Date().toISOString().slice(0, 10),
    };
    writeJson(CACHE_FILE, cache);
    console.log(`ok: ${artist || "?"} - ${title} => ${genre} (${cache[key].confidence})`);
    return;
  }

  if (cmd === "classify") {
    const genres = parseGenresArg(opt.genres);
    const episodes = listEpisodes({ from }).map((ep) => {
      const file = path.join(OUT, "episodes", `HCDS-${ep.n}.json`);
      return fs.existsSync(file) ? readJson(file, null) : null;
    }).filter(Boolean);
    if (!episodes.length) die("nenhum tracklist extraido ainda — rode `hato.mjs extract --from N`");
    const report = renderReport(episodes, genres, { includeOther: !!opt["include-other"], strict: !!opt.strict });
    writeJson(path.join(OUT, "last-report.json"), { genres, kept: report.kept, total: report.total, pending: report.pending });
    fs.writeFileSync(path.join(OUT, "report.md"), report.markdown, "utf8");
    console.log(report.markdown);
    return;
  }

  die(`comando desconhecido: ${cmd} (use list | extract | pending | set | classify)`);
}

main().catch((e) => die(e.stack || e.message));
