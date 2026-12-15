#!/usr/bin/env node
/**
 * Download tracks from Hato tracklist lookup.json
 * Creates episode folders: "Hato - HCDS 206", ...
 * Uses yt-dlp directly via Node (no PowerShell) - sequential per episode.
 */

import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';

const LOOKUP_FILE = path.resolve('skills/hato-tracklist/out/lookup.json');
const BASE_OUTPUT = path.resolve(process.env.HATO_OUTPUT_DIR || path.join('downloads', 'Hato-HCDS'));
const YT_DLP = 'yt-dlp';
function baseArgs() {
  return [
    '--skip-download',
    '--no-playlist',
    '--no-warnings',
    '--print', '%(id)s|%(title)s|%(channel)s|%(duration)s',
    '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  ];
}

function runYtDlp(args) {
  const result = spawnSync(YT_DLP, args, {
    encoding: 'utf8',
    timeout: 300000,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  return result;
}

const BAD_TITLE = /playlist|mix|compilation|full concert|live |hcds|break your|lose your|exclusive banger|break the internet|speakers|megamix|megamash/;

function isBadResult(title, channel) {
  const t = (title || '').toLowerCase();
  const c = (channel || '').toLowerCase();
  return BAD_TITLE.test(t) || BAD_TITLE.test(c);
}

function searchYoutube(query) {
  // pega ate 5 resultados e escolhe o primeiro que nao seja playlist/compilação/lixo
  const args = [`ytsearch5:${query}`, ...baseArgs()];
  const result = runYtDlp(args);
  if (result.error || result.status !== 0) return null;
  const lines = result.stdout.trim().split('\n').filter(Boolean);
  if (!lines.length) return null;
  for (const line of lines) {
    const [id, title, channel, duration] = line.split('|');
    if (isBadResult(title, channel)) continue;
    return { id, title, channel, duration, url: `https://www.youtube.com/watch?v=${id}` };
  }
  // todos ruins: pular em vez de baixar lixo
  return null;
}

function sanitizeFolderName(name) {
  return name.replace(/[<>:"/\\|?*]/g, '_').trim();
}

function sanitizeFileName(name) {
  return name.replace(/[<>:"/\\|?*]/g, '_').trim();
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function main() {
  const data = JSON.parse(fs.readFileSync(LOOKUP_FILE, 'utf8'));

  // Group by episode
  const episodes = {};
  for (const track of data) {
    const ep = track.n;
    if (!episodes[ep]) episodes[ep] = [];
    episodes[ep].push(track);
  }

  console.log(`Found ${Object.keys(episodes).length} episodes: ${Object.keys(episodes).join(', ')}`);

  for (const [epNum, tracks] of Object.entries(episodes)) {
    const folderName = `Hato - HCDS ${epNum}`;
    const folderPath = path.join(BASE_OUTPUT, sanitizeFolderName(folderName));
    fs.mkdirSync(folderPath, { recursive: true });
    console.log(`\n=== Episode ${epNum} (${tracks.length} tracks) ===`);
    console.log(`Output folder: ${folderPath}`);

    const urls = [];
    for (const track of tracks) {
      const artist = track.a ? `${track.a} ` : '';
      const query = `${artist}${track.track} dnb`;
      console.log(`  Searching: ${query}`);
      const result = searchYoutube(query);
      if (result) {
        console.log(`    Found: ${result.title} (${result.channel}) [${result.duration}]`);
        urls.push({ url: result.url, title: sanitizeFileName(result.title) });
      } else {
        console.log(`    ❌ No result found`);
      }
      // delay para evitar rate limit
      await sleep(2000);
    }

    if (urls.length === 0) {
      console.log(`  No URLs found for episode ${epNum}, skipping download`);
      continue;
    }

    // Write URL list for reference
    const urlFile = path.join(folderPath, '_urls.txt');
    fs.writeFileSync(urlFile, urls.map(u => u.url).join('\n'), 'utf8');
    console.log(`\n  URLs saved to ${urlFile}`);

    // Download sequencial com yt-dlp direto
    let ok = 0, fail = 0;
    for (const u of urls) {
      const outTmpl = path.join(folderPath, '%(title)s [%(id)s].%(ext)s');
      const args = [
        u.url,
        '-x', '--audio-format', 'mp3', '--audio-quality', '0',
        '--embed-thumbnail', '--embed-metadata',
        '--no-playlist',
        '-P', folderPath,
        '-o', outTmpl,
        '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        '--no-warnings',
      ];
      console.log(`  ▶ ${u.url}`);
      const result = runYtDlp(args);
      if (result.error) {
        console.log(`    ERRO: ${result.error.message}`);
        fail++;
      } else if (result.status === 0) {
        console.log(`    OK`);
        ok++;
      } else {
        console.log(`    FALHOU (codigo ${result.status})`);
        fail++;
      }
      await sleep(1000);
    }

    console.log(`  Concluidos: ${ok} OK | ${fail} falharam`);
  }

  console.log('\n=== All episodes processed ===');
}

main().catch(console.error);
