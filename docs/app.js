import * as THREE from 'three';
import { marked } from 'https://cdn.jsdelivr.net/npm/marked@12.0.2/lib/marked.esm.js';

const state = {
  data: null,
  filter: 'all',
  category: 'all',
  module: '',
  sort: 'name',
  query: '',
  clima: 'subtle',
};

// Ordem canônica das categorias por área (mesma ordem dos chips do site).
const CATEGORY_ORDER = [
  'Front-end', 'Back-end', 'Design & UI', 'IA & Agentes', 'Dados & Pesquisa',
  'Qualidade & Refinamento', 'DevOps & Infra', 'Automação & Produtividade',
  'Segurança', 'Negócios & Conteúdo', 'Mídia & Criação',
];

const els = {
  grid: document.getElementById('grid'),
  search: document.getElementById('search'),
  status: document.getElementById('statusLine'),
  counters: {
    total: document.getElementById('cTotal'),
    autorais: document.getElementById('cAutorais'),
    modules: document.getElementById('cModules'),
  },
  chips: [...document.querySelectorAll('.chip')],
  catChips: document.getElementById('catChips'),
  packsSection: document.getElementById('packsSection'),
  moduleFilter: document.getElementById('moduleFilter'),
  sort: document.getElementById('sort'),
  detail: document.getElementById('detail'),
  detailContent: document.getElementById('detailContent'),
  detailClose: document.getElementById('detailClose'),
  backdrop: document.getElementById('modalBackdrop'),
  modeToggle: document.getElementById('modeToggle'),
  animToggle: document.getElementById('animToggle'),
  themeBtn: document.getElementById('themeBtn'),
  sectionNav: [...document.querySelectorAll('.sec-btn')],
  nowPlaying: document.getElementById('nowPlaying'),
  npTitle: document.getElementById('npTitle'),
  npTitleDup: document.getElementById('npTitleDup'),
  npTime: document.getElementById('npTime'),
  volRange: document.getElementById('volRange'),
  volIcon: document.getElementById('volIcon'),
  muteBtn: document.getElementById('muteBtn'),
  guideBtn: document.getElementById('guideBtn'),
  guideIniBtn: document.getElementById('guideIniBtn'),
  guideOverlay: document.getElementById('guideOverlay'),
  guideBody: document.getElementById('guideBody'),
  guideClose: document.getElementById('guideClose'),
  avatar: document.getElementById('avatar'),
  avatarDetail: document.getElementById('avatarDetail'),
  avatarDetailClose: document.getElementById('avatarDetailClose'),
  dashboard: document.getElementById('dashboardSection'),
  main: document.querySelector('main'),
  controls: document.querySelector('.controls'),
  dashPlay: document.getElementById('dashPlay'),
  dashAuto: document.getElementById('dashAuto'),
  dashAutoInterval: document.getElementById('dashAutoInterval'),
  dashClear: document.getElementById('dashClear'),
  dashModes: [...document.querySelectorAll('.dash-mode')],
  flowWrap: document.getElementById('dashFlowWrap'),
  graphWrap: document.getElementById('graphWrap'),
  flowSvg: document.getElementById('flowSvg'),
  graphSvg: document.getElementById('graphSvg'),
  graphReset: document.getElementById('graphReset'),
  graphLegend: document.getElementById('graphLegend'),
  gfilterAll: document.getElementById('gfilterAll'),
  gfilterExec: document.getElementById('gfilterExec'),
  detailPanel: document.getElementById('detailPanel'),
  detailCloseGraph: document.getElementById('detailCloseGraph'),
  detailKindLabel: document.getElementById('detailKindLabel'),
  detailCrumb: document.getElementById('detailCrumb'),
  detailTitle: document.getElementById('detailTitle'),
  detailDesc: document.getElementById('detailDesc'),
  detailMeta: document.getElementById('detailMeta'),
  detailTriggers: document.getElementById('detailTriggers'),
  detailLinks: document.getElementById('detailLinks'),
  detailRunBtn: document.getElementById('detailRunBtn'),
  telmPrompt: document.getElementById('telmPrompt'),
  telmSkill: document.getElementById('telmSkill'),
  telmModel: document.getElementById('telmModel'),
  telmStatus: document.getElementById('telmStatus'),
  telmLat: document.getElementById('telmLat'),
  telmTok: document.getElementById('telmTok'),
  telmLadder: document.getElementById('telmLadder'),
  telmLog: document.getElementById('telmLog'),
};

let musicState = { tracks: [], currentIndex: -1, audio: null, ytPlayer: null, ytReady: false };
let shuffledTracks = [];
let ytPlaylist = [];
let ytShuffledTracks = [];
const VOL_KEY = 'skillstudio.volume';
const MUTE_KEY = 'skillstudio.muted';
let volLevel = 0.7;
let isMuted = false;

function loadVolumePrefs() {
  try {
    const v = parseFloat(localStorage.getItem(VOL_KEY));
    if (!isNaN(v)) volLevel = Math.min(1, Math.max(0, v));
    isMuted = localStorage.getItem(MUTE_KEY) === '1';
  } catch (_) {}
}

function applyVolume(vol) {
  volLevel = vol;
  try { localStorage.setItem(VOL_KEY, String(vol)); } catch (_) {}
  if (musicState.audio) {
    musicState.audio.volume = isMuted ? 0 : volLevel;
  }
  if (musicState.ytPlayer) {
    try { musicState.ytPlayer.setVolume(Math.round((isMuted ? 0 : volLevel) * 100)); } catch (_) {}
  }
  syncVolUI();
}

function toggleMute() {
  isMuted = !isMuted;
  try { localStorage.setItem(MUTE_KEY, isMuted ? '1' : '0'); } catch (_) {}
  applyVolume(volLevel);
}

function syncVolUI() {
  const range = els.volRange;
  const icon = els.volIcon;
  const btn = els.muteBtn;
  if (!range || !icon || !btn) return;
  range.value = String(Math.round(volLevel * 100));
  btn.classList.toggle('muted', isMuted);
  icon.textContent = isMuted || volLevel === 0 ? '×' : volLevel < 0.5 ? '♪' : '♪♪';
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

async function load() {
  const res = await fetch('data/skills.json');
  state.data = await res.json();
  const s = state.data;
  els.counters.total.textContent = s.counts.total;
  els.counters.autorais.textContent = s.counts.autorais;
  els.counters.modules.textContent = s.counts.modules;
  populateModules();
  populateCategories();
  els.status.textContent = `${s.counts.total} skills · ${s.counts.autorais} autorais · ${s.counts.ecc} ECC · ${s.counts.modules} módulos`;
  render();
}

function populateModules() {
  const modules = [...new Set(state.data.skills.map(x => x.module).filter(Boolean))].sort();
  els.moduleFilter.innerHTML = '<option value="">MÓDULO: TODOS</option>' +
    modules.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join('');
}

function populateCategories() {
  if (!els.catChips) return;
  const counts = {};
  for (const s of state.data.skills) {
    if (s.category) counts[s.category] = (counts[s.category] || 0) + 1;
  }
  const cats = CATEGORY_ORDER.filter(c => counts[c]);
  els.catChips.innerHTML =
    '<button class="chip active" data-category="all">TODAS</button>' +
    cats.map(c => `<button class="chip" data-category="${esc(c)}">${esc(c.toUpperCase())} (${counts[c]})</button>`).join('');
}

function matches(skill) {
  if (state.filter === 'autoral' && skill.origin !== 'autoral') return false;
  if (state.filter === 'ecc' && skill.origin !== 'ecc') return false;
  if (state.category && state.category !== 'all' &&
      skill.category !== state.category && skill.category2 !== state.category) return false;
  if (state.module && skill.module !== state.module) return false;
  if (state.query) {
    const q = state.query.toLowerCase();
    const hay = `${skill.name} ${skill.description} ${skill.module} ${skill.origin} ${skill.category || ''} ${skill.category2 || ''}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

function sortKey(skill) {
  switch (state.sort) {
    case 'cost': return { light: 0, medium: 1, heavy: 2 }[skill.cost] ?? 3;
    case 'module': return skill.module ?? 'zz';
    default: return skill.id;
  }
}

function render() {
  const list = state.data.skills.filter(matches);
  list.sort((a, b) => {
    const ka = sortKey(a), kb = sortKey(b);
    if (ka < kb) return -1;
    if (ka > kb) return 1;
    return a.id.localeCompare(b.id);
  });
  els.status.textContent = `${list.length} / ${state.data.skills.length} skills`;
  els.grid.innerHTML = list.map(cardHtml).join('') ||
    '<p class="status-line">nenhuma skill encontrada para o filtro.</p>';
}

function cardHtml(s) {
  const originTag = s.origin === 'autoral'
    ? '<span class="origin-tag">AUTORAL</span>'
    : '<span class="origin-tag ecc">ECC</span>';
  const cost = s.cost ? `<span class="badge-cost ${esc(s.cost)}">${esc(s.cost).toUpperCase()}</span>` : '';
  return `
  <article class="card origin-${esc(s.origin)}" data-id="${esc(s.id)}" tabindex="0">
    <div class="card-top">
      <span class="card-name">${esc(s.id)}</span>
      ${originTag}
    </div>
    <p class="card-desc">${esc((s.description || '').slice(0, 180))}</p>
    <div class="card-meta">
      ${cost}
      ${s.category ? `<span class="cat-tag">${esc(s.category)}</span>` : ''}
      ${s.module ? `<span>${esc(s.module)}</span>` : ''}
      ${s.stability ? `<span>${esc(s.stability)}</span>` : ''}
    </div>
  </article>`;
}

function openDetail(id) {
  const s = state.data.skills.find(x => x.id === id);
  if (!s) return;
  dashLogEntry('view', s.id, (s.description || '').slice(0, 60));
  const installCmd = `install.sh --skills ${s.id}`;
  const meta = [
    `ORIGEM: ${s.origin.toUpperCase()}`,
    s.category ? `ÁREA: ${s.category}${s.category2 ? ` · ${s.category2}` : ''}` : '',
    s.module ? `MÓDULO: ${s.module}` : '',
    s.cost ? `CUSTO: ${s.cost}` : '',
    s.stability ? `ESTABILIDADE: ${s.stability}` : '',
    s.defaultInstall != null ? `INSTALAÇÃO PADRÃO: ${s.defaultInstall ? 'SIM' : 'NÃO'}` : '',
  ].filter(Boolean).join(' · ');
  els.detailContent.innerHTML = `
    <h1>${esc(s.id)}</h1>
    <p class="detail-meta">${esc(meta)}</p>
    <div class="detail-run">
      <button class="dash-btn" data-run-skill="${esc(s.id)}">▶ RODAR ESTA SKILL NO FLUXO</button>
    </div>
    <div class="install-cmd">
      <code>${esc(installCmd)}</code>
      <button class="copy-btn" data-copy="${esc(installCmd)}">COPIAR</button>
    </div>
    <a class="github-link" href="${esc(s.github)}" target="_blank" rel="noopener">ver no GitHub →</a>
    <div class="body">${marked.parse(s.body || '')}</div>
  `;
  els.detail.classList.add('open');
  els.detail.setAttribute('aria-hidden', 'false');
  els.backdrop.hidden = false;
  els.detail.scrollTop = 0;
}

function closeDetail() {
  els.detail.classList.remove('open');
  els.detail.setAttribute('aria-hidden', 'true');
  els.backdrop.hidden = true;
}

async function openGuide(file = 'data/guia-opencode.md') {
  els.guideOverlay.hidden = false;
  els.guideBody.innerHTML = 'carregando guia...';
  try {
    const res = await fetch(file);
    const md = await res.text();
    els.guideBody.innerHTML = marked.parse(md);
    document.body.style.overflow = 'hidden';
  } catch (err) {
    els.guideBody.innerHTML = 'erro ao carregar o guia: ' + esc(err.message);
  }
}

function closeGuide() {
  els.guideOverlay.hidden = true;
  document.body.style.overflow = '';
}

/* ---- three.js clima de fundo ---- */
let scene, camera, renderer, composer, particles, lyricSprites = [];
let clock = new THREE.Clock();
const COLORS = { subtle: 0x00ff66, aggressive: 0x00ff66 };
let animMode = 'A'; // A: frase central | B: anel de linhas | C: letreiro na onda
let wordRotationTimer = 0;
const WORD_ROTATION_INTERVAL = 6000;

function initThree() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg3d'), alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  makeWave();
  buildLyricAnim();
  animate();
}

function makeWave() {
  const count = 700;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (i / count - 0.5) * 70;
    pos[i * 3 + 1] = 0;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: COLORS.subtle,
    size: 0.12,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  particles = new THREE.Points(geo, mat);
  particles.userData.base = pos;
  scene.add(particles);
}

const TECHNO_LYRICS = [
  'Buy it, use it, break it, fix it',
  'Trash it, change it, mail, upgrade it',
  'Charge it, point it, zoom it, press it',
  'Snap it, work it, quick, erase it',
  'Write it, cut it, paste it, save it',
  'Load it, check it, quick, rewrite it',
  'Plug it, play it, burn it, rip it',
  'Drag and drop it, zip, unzip it',
  'Lock it, fill it, call it, find it',
  'View it, code it, jam, unlock it',
  'Surf it, scroll it, pause it, click it',
  'Cross it, crack it, switch, update it',
  'Name it, read it, tune it, print it',
  'Scan it, send it, fax, rename it',
  'Touch it, bring it, pay it, watch it',
  'Turn it, leave it, start, format it',
];

const TECHNO_PHRASES = [
  'Buy it', 'use it', 'break it', 'fix it',
  'Trash it', 'change it', 'mail', 'upgrade it',
  'Charge it', 'point it', 'zoom it', 'press it',
  'Snap it', 'work it', 'quick', 'erase it',
  'Write it', 'cut it', 'paste it', 'save it',
  'Load it', 'check it', 'rewrite it',
  'Plug it', 'play it', 'burn it', 'rip it',
  'Drag and drop it', 'zip', 'unzip it',
  'Lock it', 'fill it', 'call it', 'find it',
  'View it', 'code it', 'jam', 'unlock it',
  'Surf it', 'scroll it', 'pause it', 'click it',
  'Cross it', 'crack it', 'switch', 'update it',
  'Name it', 'read it', 'tune it', 'print it',
  'Scan it', 'send it', 'fax', 'rename it',
  'Touch it', 'bring it', 'pay it', 'watch it',
  'Turn it', 'leave it', 'start', 'format it',
];

function makeLyricTexture(line, w, h, fontSize) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.font = `${fontSize}px JetBrains Mono, monospace`;
  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'middle';
  ctx.fillText(line, 16, h / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function disposeLyrics() {
  lyricSprites.forEach(sp => {
    scene.remove(sp);
    if (sp.material.map) sp.material.map.dispose();
    sp.material.dispose();
  });
  lyricSprites = [];
}

function buildLyricAnim() {
  disposeLyrics();
  if (animMode === 'A') buildLyricCentral();
  else if (animMode === 'B') buildLyricRing();
  else buildLyricTicker();
}

/* Modo A — frase central: 1 sprite grande, troca a linha a cada 4s */
function buildLyricCentral() {
  const mat = new THREE.SpriteMaterial({
    map: makeLyricTexture(TECHNO_LYRICS[0], 1400, 70, 42),
    transparent: true, opacity: 0.8,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.position.set(0, 0, 0);
  sprite.scale.set(34, 1.9, 1);
  sprite.userData = { lineIdx: 0 };
  scene.add(sprite);
  lyricSprites.push(sprite);
}

/* Modo B — anel de sprites, cada um com UMA frase do Technologic, alternando */
function buildLyricRing() {
  const n = 16;
  const step = Math.floor(TECHNO_PHRASES.length / n);
  for (let i = 0; i < n; i++) {
    const phraseIdx = (i * step) % TECHNO_PHRASES.length;
    const mat = new THREE.SpriteMaterial({
      map: makeLyricTexture(TECHNO_PHRASES[phraseIdx], 700, 56, 30),
      transparent: true, opacity: 0.6,
    });
    const sprite = new THREE.Sprite(mat);
    const a = (i / n) * Math.PI * 2;
    sprite.position.set(Math.cos(a) * 26, (Math.random() - 0.5) * 10, Math.sin(a) * 26);
    sprite.scale.set(14, 1.4, 1);
    sprite.userData = { lineIdx: phraseIdx, angle: a, radius: 26, speed: 0.05 + Math.random() * 0.05 };
    scene.add(sprite);
    lyricSprites.push(sprite);
  }
}

/* Modo C — letreiro: linhas passando ao longo do osciloscópio */
function buildLyricTicker() {
  const n = TECHNO_LYRICS.length;
  for (let i = 0; i < n; i++) {
    const mat = new THREE.SpriteMaterial({
      map: makeLyricTexture(TECHNO_LYRICS[i], 900, 48, 26),
      transparent: true, opacity: 0.35,
    });
    const sprite = new THREE.Sprite(mat);
    const x = (i / n - 0.5) * 40;
    sprite.position.set(x, 0, 1);
    sprite.scale.set(14, 1.2, 1);
    sprite.userData = { lineIdx: i, baseX: x, phase: i / n };
    scene.add(sprite);
    lyricSprites.push(sprite);
  }
}

function setClima(mode) {
  state.clima = mode;
  document.body.setAttribute('data-clima', mode);
  const color = COLORS[mode];
  if (particles) particles.material.color.setHex(color);
  lyricSprites.forEach(sp => { sp.material.color.setHex(color); });
  const mt = mode === 'aggressive'
    ? { color: 0x00ff66, intensity: 2.2 }
    : { color: 0x00ff66, intensity: 1.0 };
  document.body.style.setProperty('--glow-color', `#${mt.color.toString(16).padStart(6, '0')}`);
}

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  const tMs = t * 1000;
  const speed = state.clima === 'aggressive' ? 4 : 1;

  // rotaciona frases do Technologic (A e B trocam texto; C desloca na onda)
  if (tMs - wordRotationTimer >= WORD_ROTATION_INTERVAL) {
    wordRotationTimer = tMs;
    if (animMode === 'A' || animMode === 'B') {
      lyricSprites.forEach(sprite => {
        const list = animMode === 'A' ? TECHNO_LYRICS : TECHNO_PHRASES;
        const w = animMode === 'A' ? 1400 : 700;
        const fs = animMode === 'A' ? 42 : 30;
        const next = (sprite.userData.lineIdx + 1) % list.length;
        sprite.userData.lineIdx = next;
        const oldMap = sprite.material.map;
        sprite.material.map = makeLyricTexture(list[next], w, 70, fs);
        sprite.material.needsUpdate = true;
        if (oldMap) oldMap.dispose();
      });
    }
  }

  // osciloscópio: partículas em onda
  if (particles) {
    const pos = particles.geometry.attributes.position.array;
    const base = particles.userData.base;
    for (let i = 0; i < pos.length; i += 3) {
      const x = base[i];
      const y = Math.sin(x * 0.35 + t * (1.6 * speed)) * 1.6
        + Math.sin(x * 0.9 - t * 2.2 * speed) * 0.7
        + Math.sin(x * 0.15 + t * 0.8 * speed) * 2.4;
      pos[i + 1] = y;
    }
    particles.geometry.attributes.position.needsUpdate = true;
    particles.rotation.y = Math.sin(t * 0.05 * speed) * 0.4;
    if (state.clima === 'aggressive') {
      particles.rotation.z = Math.sin(t * 1.4) * 0.1;
    }
  }

  lyricSprites.forEach(sp => {
    const u = sp.userData;
    if (animMode === 'A') {
      // central: pulso leve
      const pulse = 1 + Math.sin(t * 1.5) * 0.04;
      sp.scale.set(34 * pulse, 1.9 * pulse, 1);
      sp.material.opacity = 0.6 + Math.sin(t * 1.5) * 0.2;
    } else if (animMode === 'B') {
      // anel: orbita
      u.angle += u.speed * 0.004 * speed;
      sp.position.x = Math.cos(u.angle) * u.radius;
      sp.position.z = Math.sin(u.angle) * u.radius;
      if (state.clima === 'aggressive') {
        sp.position.y += Math.sin(t * 3 + u.angle) * 0.01;
      }
    } else {
      // letreiro: linhas deslizam da direita p/ esquerda sobre a onda
      const wrap = 55;
      const off = (u.phase + t * 0.02 * speed) % 1;
      const x = (off - 0.5) * wrap;
      sp.position.x = x;
      sp.position.y = Math.sin(x * 0.35 + t * 1.6) * 1.6
        + Math.sin(x * 0.9 - t * 2.2) * 0.7;
      // fade nas bordas (esquerda some, direita entra)
      const fadeIn = Math.min(1, (x + wrap / 2) / 8);
      const fadeOut = Math.min(1, (wrap / 2 - x) / 8);
      sp.material.opacity = 0.25 + Math.min(fadeIn, fadeOut) * 0.6;
    }
  });

  // parallax do mouse
  const px = (mouseX / window.innerWidth - 0.5) * (state.clima === 'aggressive' ? 4 : 2);
  const py = (mouseY / window.innerHeight - 0.5) * (state.clima === 'aggressive' ? 3 : 1.5);
  camera.position.x += (px - camera.position.x) * 0.04;
  camera.position.y += (-py - camera.position.y) * 0.04;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}

let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
document.addEventListener('visibilitychange', () => {
  // three.js segue animando; pausa só o que for pesado: reduz em background
});

const SOUNDS = {
  loading: new Audio('assets/sounds/robocop_loading.wav'),
  scanner: new Audio('assets/sounds/kitt_scanner.wav'),
  done: new Audio('assets/sounds/robocop_done.wav')
};

function playSfx(type) {
  if (SOUNDS[type]) {
    SOUNDS[type].currentTime = 0;
    SOUNDS[type].play().catch(() => {});
  }
}
function showSection(name) {
  els.sectionNav.forEach(b => b.classList.toggle('active', b.dataset.sec === name));
  const isDash = name === 'dashboard';
  if (els.dashboard) els.dashboard.hidden = !isDash;
  if (els.main) els.main.hidden = isDash;
  if (els.controls) els.controls.hidden = isDash;
  if (isDash) dashInit();
  return name;
}

/* ---- dashboard de execução (fluxo de uso) ---- */
const DASH_NODES = [
  { id: 'prompt', label: 'PRÉVIA DO PROMPT', sub: 'conteúdo do prompt', x: 75, y: 240 },
  { id: 'roteamento', label: 'MOTOR DE ROTEAMENTO', sub: 'análise de contexto', x: 260, y: 240 },
  { id: 'skill', label: 'SKILL ACIONADA', sub: 'skill identificada', x: 445, y: 150 },
  { id: 'subagente', label: 'ATIVAÇÃO DE AGENTE', sub: 'execução', x: 445, y: 330 },
  { id: 'verif', label: 'VERIFICAÇÃO', sub: 'nota ≥ 80', x: 630, y: 240 },
  { id: 'entrega', label: 'ENTREGA', sub: 'concluído', x: 815, y: 240 },
];
const DASH_EDGES = [
  ['prompt', 'roteamento'],
  ['roteamento', 'skill'],
  ['skill', 'subagente'],
  ['skill', 'verif'],
  ['subagente', 'verif'],
  ['verif', 'entrega'],
];
const DASH_LADDER = [
  'PRÉVIA DO PROMPT',
  'MOTOR DE ROTEAMENTO',
  'SKILL ACIONADA',
  'ATIVAÇÃO DE AGENTE',
  'VERIFICAÇÃO · NOTA ≥ 80',
  'ENTREGA CONCLUÍDA',
];
const dashState = { built: false, raf: 0, running: false, lastTs: 0, particles: [], edgeEls: {}, nodeEls: {}, clock: 0, currentSkill: null };
const EXEC_KEY = 'skillstudio.exec';
const LAYOUT_KEY = 'skillstudio.flowlayout';

function saveFlowLayout() {
  const pos = {};
  DASH_NODES.forEach(n => { pos[n.id] = [Math.round(n.x), Math.round(n.y)]; });
  try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(pos)); } catch (_) {}
}
function loadFlowLayout() {
  try {
    const saved = JSON.parse(localStorage.getItem(LAYOUT_KEY) || 'null');
    if (!saved) return;
    DASH_NODES.forEach(n => { if (saved[n.id]) { n.x = saved[n.id][0]; n.y = saved[n.id][1]; } });
  } catch (_) {}
}

function dashInit() {
  if (!els.flowSvg) return;
  if (!dashState.built) {
    loadFlowLayout();
    buildFlow();
    renderLadder();
    renderLog();
    els.dashPlay.addEventListener('click', dashRun);
    els.dashClear.addEventListener('click', () => {
      try { localStorage.removeItem(EXEC_KEY); } catch (_) {}
      renderLog();
    });
  }
  if (!dashState.raf) {
    dashState.lastTs = performance.now();
    dashState.raf = requestAnimationFrame(dashTick);
  }
}

function buildFlow() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = els.flowSvg;
  svg.innerHTML = '';
  const defs = document.createElementNS(ns, 'defs');
  const filter = document.createElementNS(ns, 'filter');
  filter.setAttribute('id', 'dash-glow');
  filter.setAttribute('x', '-50%'); filter.setAttribute('y', '-50%');
  filter.setAttribute('width', '200%'); filter.setAttribute('height', '200%');
  const feG = document.createElementNS(ns, 'feGaussianBlur');
  feG.setAttribute('stdDeviation', '2');
  const feM = document.createElementNS(ns, 'feMerge');
  const feMn = document.createElementNS(ns, 'feMergeNode');
  const feMn2 = document.createElementNS(ns, 'feMergeNode');
  feMn2.setAttribute('in', 'SourceGraphic');
  feM.appendChild(feMn); feM.appendChild(feMn2);
  filter.appendChild(feG); filter.appendChild(feM);
  defs.appendChild(filter);
  svg.appendChild(defs);

  dashState.edgeEls = {};
  DASH_EDGES.forEach(([a, b], i) => {
    const pa = DASH_NODES.find(n => n.id === a);
    const pb = DASH_NODES.find(n => n.id === b);
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('class', 'flow-edge');
    line.setAttribute('x1', pa.x); line.setAttribute('y1', pa.y);
    line.setAttribute('x2', pb.x); line.setAttribute('y2', pb.y);
    svg.appendChild(line);
    dashState.edgeEls[i] = line;
    for (let k = 0; k < 5; k++) {
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('class', 'flow-particle');
      c.setAttribute('r', '2.6');
      c.setAttribute('opacity', '0');
      svg.appendChild(c);
      dashState.particles.push({ edge: i, from: pa, to: pb, p: Math.random(), speed: 0.0016 + Math.random() * 0.0018, el: c, phase: k / 5, warn: k === 4 });
    }
  });

  dashState.nodeEls = {};
  DASH_NODES.forEach(n => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'flow-node');
    g.setAttribute('data-node', n.id);
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', n.x - 72); rect.setAttribute('y', n.y - 26);
    rect.setAttribute('width', '144'); rect.setAttribute('height', '52');
    rect.setAttribute('rx', '4');
    g.appendChild(rect);
    const title = document.createElementNS(ns, 'text');
    title.setAttribute('class', 'node-title');
    title.setAttribute('x', n.x); title.setAttribute('y', n.y - 4);
    title.setAttribute('text-anchor', 'middle');
    title.textContent = n.label;
    g.appendChild(title);
    const sub = document.createElementNS(ns, 'text');
    sub.setAttribute('class', 'node-sub');
    sub.setAttribute('x', n.x); sub.setAttribute('y', n.y + 12);
    sub.setAttribute('text-anchor', 'middle');
    // Truncagem básica
    sub.textContent = n.sub.length > 20 ? n.sub.slice(0, 17) + '...' : n.sub;
    g.appendChild(sub);
    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('class', 'node-dot');
    dot.setAttribute('cx', n.x + 66); dot.setAttribute('cy', n.y - 20);
    dot.setAttribute('r', '3');
    g.appendChild(dot);
    svg.appendChild(g);
    dashState.nodeEls[n.id] = g;
  });
  attachFlowDrag(svg);
  dashState.built = true;
}

function getNodeById(id) { return DASH_NODES.find(n => n.id === id); }

function refreshNodePosition(node) {
  const g = dashState.nodeEls[node.id];
  if (!g) return;
  g.querySelector('rect').setAttribute('x', node.x - 72);
  g.querySelector('rect').setAttribute('y', node.y - 26);
  const title = g.querySelector('.node-title');
  title.setAttribute('x', node.x);
  title.setAttribute('y', node.y - 4);
  // Se for o nó de Skill, atualizar com dados da execução
  if (node.id === 'skill' && dashState.currentSkill) {
    title.textContent = dashState.currentSkill.length > 20 ? dashState.currentSkill.slice(0, 17) + '...' : dashState.currentSkill;
  }
  const sub = g.querySelector('.node-sub');
  sub.setAttribute('x', node.x);
  sub.setAttribute('y', node.y + 12);
  // Se for o nó de Skill, atualizar sub com o agente
  if (node.id === 'skill') {
    sub.textContent = "Agent: OpenCode";
  }
  g.querySelector('.node-dot').setAttribute('cx', node.x + 66);
  g.querySelector('.node-dot').setAttribute('cy', node.y - 20);
  DASH_EDGES.forEach(([a, b], i) => {
    const line = dashState.edgeEls[i];
    if (!line) return;
    const pa = getNodeById(a), pb = getNodeById(b);
    if (pa === node || pb === node) {
      line.setAttribute('x1', pa.x); line.setAttribute('y1', pa.y);
      line.setAttribute('x2', pb.x); line.setAttribute('y2', pb.y);
    }
  });
  dashState.particles.forEach(p => {
    if (p.from === node || p.to === node) {
      const x = p.from.x + (p.to.x - p.from.x) * p.p;
      const y = p.from.y + (p.to.y - p.from.y) * p.p;
      p.el.setAttribute('cx', x); p.el.setAttribute('cy', y);
    }
  });
}

function attachFlowDrag(svg) {
  let dragging = null;
  let offX = 0, offY = 0;
  const toFlow = (clientX, clientY) => {
    const rect = svg.getBoundingClientRect();
    return { rect, scaleX: 1000 / rect.width, scaleY: 480 / rect.height };
  };
  // Pointer Events: o mesmo arraste funciona com mouse e com o dedo no celular.
  svg.addEventListener('pointerdown', (e) => {
    const target = e.target.closest ? e.target.closest('.flow-node') : null;
    if (!target) return;
    const id = target.getAttribute('data-node');
    const node = getNodeById(id);
    if (!node) return;
    e.preventDefault();
    const { rect, scaleX, scaleY } = toFlow(e.clientX, e.clientY);
    dragging = node;
    offX = (e.clientX - rect.left) * scaleX - node.x;
    offY = (e.clientY - rect.top) * scaleY - node.y;
    target.classList.add('dragging');
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const { rect, scaleX, scaleY } = toFlow(e.clientX, e.clientY);
    dragging.x = Math.min(950, Math.max(50, (e.clientX - rect.left) * scaleX - offX));
    dragging.y = Math.min(460, Math.max(20, (e.clientY - rect.top) * scaleY - offY));
    refreshNodePosition(dragging);
  });
  const endDrag = () => {
    if (!dragging) return;
    const g = dashState.nodeEls[dragging.id];
    if (g) g.classList.remove('dragging');
    saveFlowLayout();
    dragging = null;
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
}

function dashTick(ts) {
  dashState.raf = 0;
  if (!els.dashboard || els.dashboard.hidden) return;
  const dt = Math.min(50, ts - dashState.lastTs);
  dashState.lastTs = ts;
  dashState.clock += dt;
  dashState.particles.forEach(p => {
    const base = (dashState.clock * p.speed + p.phase) % 1;
    p.p = base;
    const x = p.from.x + (p.to.x - p.from.x) * p.p;
    const y = p.from.y + (p.to.y - p.from.y) * p.p;
    p.el.setAttribute('cx', x);
    p.el.setAttribute('cy', y);
    const edgeActive = dashState.edgeEls[p.edge] && dashState.edgeEls[p.edge].classList.contains('run');
    const edgeDone = dashState.edgeEls[p.edge] && dashState.edgeEls[p.edge].classList.contains('done');
    p.el.setAttribute('opacity', (edgeActive || edgeDone) ? '1' : '0.18');
    p.el.setAttribute('class', 'flow-particle' + (p.warn ? ' warn' : '') + (edgeDone ? '' : (edgeActive ? '' : '')));
  });
  dashState.raf = requestAnimationFrame(dashTick);
}

function setNode(id, cls) {
  const g = dashState.nodeEls[id];
  if (!g) return;
  ['run', 'done', 'err'].forEach(c => g.classList.remove(c));
  if (cls) g.classList.add(cls);
}
function setEdge(i, cls) {
  const e = dashState.edgeEls[i];
  if (!e) return;
  ['run', 'done', 'err'].forEach(c => e.classList.remove(c));
  if (cls) e.classList.add(cls);
}
function setStatus(kind, txt) {
  els.telmStatus.textContent = txt || '';
  els.telmStatus.className = 'telm-val ' + (kind === 'ok' ? 'status-ok' : kind === 'run' ? 'status-run' : 'status-err');
}
function setAllNodes(cls) { DASH_NODES.forEach(n => setNode(n.id, cls)); }
function setAllEdges(cls) { DASH_EDGES.forEach((_, i) => setEdge(i, cls)); }

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// Checagem local da skill (metadados reais do catálogo): 40 descrição +
// 20 módulo + 25 gatilhos + 15 custo/estabilidade. É a "nota" mostrada na
// verificação do fluxo — honesta como checagem de metadados, não como
// julgamento de qualidade por IA.
function localCheckScore(skill) {
  if (!skill) return 0;
  let score = 0;
  if (skill.description) score += 40;
  if (skill.module) score += 20;
  if (skill.triggers && skill.triggers.length) score += 25;
  if (skill.cost || skill.stability) score += 15;
  return score;
}

function dashLogEntry(kind, skill, prompt) {
  try {
    const arr = JSON.parse(localStorage.getItem(EXEC_KEY) || '[]');
    arr.push({ t: Date.now(), kind, skill, prompt });
    localStorage.setItem(EXEC_KEY, JSON.stringify(arr.slice(-30)));
  } catch (_) {}
  renderLog();
}

function renderLog() {
  if (!els.telmLog) return;
  let arr = [];
  try { arr = JSON.parse(localStorage.getItem(EXEC_KEY) || '[]'); } catch (_) {}
  if (!arr.length) {
    els.telmLog.innerHTML = '<li>nenhuma execução registrada ainda.</li>';
    return;
  }
  els.telmLog.innerHTML = arr.slice().reverse().map(e => {
    const time = new Date(e.t).toLocaleTimeString('pt-BR');
    const lbl = e.kind === 'run' ? 'EXEC' : e.kind === 'view' ? 'VIEW' : 'COPY';
    return `<li class="${e.kind === 'err' ? 'log-err' : ''}"><span class="log-time">${time}</span> [${lbl}] <span class="log-skill">${esc(e.skill || '')}</span>${e.prompt ? ` — ${esc(e.prompt)}` : ''}</li>`;
  }).join('');
}

function renderLadder() {
  if (!els.telmLadder) return;
  els.telmLadder.innerHTML = DASH_LADDER.map((s, i) => `<li data-step="${i}">${esc(s)}</li>`).join('');
}
function setLadderStep(i, cls) {
  const items = els.telmLadder.querySelectorAll('li');
  items.forEach((li, j) => {
    li.classList.remove('step-done', 'step-run');
    if (j < i) li.classList.add('step-done');
    else if (j === i && cls) li.classList.add(cls);
  });
}

async function dashRun(forcedSkillId) {
  if (dashState.running) return;
  playSfx('scanner');
  dashState.running = true;
  // P4 mínimo: latência REAL medida aqui (performance.now) — antes telmLat
  // nunca era preenchido.
  const t0 = performance.now();
  if (els.dashPlay) els.dashPlay.disabled = true;
  const skills = (state.data && state.data.skills) || [];
  let pick = null;
  if (forcedSkillId) pick = skills.find(s => s.id === forcedSkillId) || null;
  if (!pick) {
    if (!dashState.allQueue || dashState.allQueue.length === 0) {
      dashState.allQueue = [...skills];
      // embaralha ou mantém ordem
    }
    pick = dashState.allQueue.shift() || skills[0];
  }
  const skillName = pick ? pick.id : 'dnb-production';
  const module = pick ? (pick.module || 'outros') : 'dnb';
  const prompt = pick ? (pick.description || '').slice(0, 70) + '...' : 'gerar faixa original de drum and bass, 174 bpm';
  dashState.currentSkill = skillName;
  if (els.telmPrompt) els.telmPrompt.textContent = '"' + prompt + '"';
  if (els.telmSkill) els.telmSkill.textContent = skillName;
  if (els.telmModel) els.telmModel.textContent = 'opencode/deepseek-v4.1-flash-free';
  if (els.telmStatus) els.telmStatus.textContent = 'EXECUTANDO';
  // P4 mínimo: tokens são uma ESTIMATIVA honesta do prompt (~4 caracteres por
  // token, regra prática) — não há chamada real de IA para contar de verdade.
  if (els.telmTok) els.telmTok.textContent = '~' + Math.max(1, Math.ceil(prompt.length / 4));
  if (els.telmLat) els.telmLat.textContent = '…';
  setAllNodes(''); setAllEdges(''); setLadderStep(-1);
  // Restaura o texto da escada (a verificação mostra a nota da última execução).
  if (els.telmLadder) {
    const items = els.telmLadder.querySelectorAll('li');
    if (items[4]) items[4].textContent = DASH_LADDER[4];
  }
  setStatus('run', 'EXECUTANDO');
  emitSkillEvent('skill:start', { skillId: skillName, module, prompt, forced: !!forcedSkillId });

  // P4 mínimo: durações variam a cada execução (antes: sleep fixo de 200ms
  // em todas as etapas, o que deixava o padrão repetido e óbvio).
  const stepMs = (base) => Math.round(base * (0.7 + Math.random() * 0.6));

  const step = async (idx, dur) => {
    const node = DASH_NODES[idx];
    setNode(node.id, 'run');
    if (idx > 0) { setEdge(idx === 2 ? 1 : idx === 3 ? 2 : idx - 1, 'run'); }
    setLadderStep(idx, 'step-run');
    if (idx === 1 && els.telmLadder) {
      const items = els.telmLadder.querySelectorAll('li');
      if (items[1]) items[1].textContent = "MOTOR DE ROTEAMENTO";
    }
    emitSkillEvent('skill:step', { step: idx, skillId: skillName, module, status: 'run' });
    await sleep(dur);
    setNode(node.id, 'done');
    setLadderStep(idx, '');
    if (idx === 1 && els.telmLadder) {
      const items = els.telmLadder.querySelectorAll('li');
      if (items[1]) items[1].textContent = DASH_LADDER[1];
    }
    setEdge(idx === 2 ? 1 : idx === 3 ? 2 : idx === 4 ? 3 : idx, 'done');
  };

  await step(0, stepMs(180));                       // prompt
  await step(1, stepMs(320));                       // roteamento (analisa contexto)
  playSfx('loading');
  setEdge(2, 'run'); await step(2, stepMs(220));    // skill → subagente
  emitSkillEvent('skill:step', { step: 2, skillId: skillName, module, status: 'activate' });
  setNode('subagente', 'run'); setEdge(3, 'run'); setLadderStep(3, 'step-run');
  emitSkillEvent('skill:step', { step: 3, skillId: skillName, module, status: 'activate' });
  await sleep(stepMs(300));
  setNode('subagente', 'done');
  setEdge(4, 'run'); await step(4, stepMs(260));    // verificação
  setLadderStep(4, 'step-run'); await sleep(stepMs(180));
  // P4 mínimo: a "nota" da verificação agora é calculada de verdade a partir
  // de um checklist local da skill (descrição, módulo, gatilhos, custo/
  // estabilidade) — não é um julgamento de IA, é checagem de metadados,
  // e o status final mostra o valor. (O id 'verificacao' não existe — o
  // certo é 'verif', já marcado como done pelo step(4) — linha morta removida.)
  const checkScore = localCheckScore(pick);
  if (els.telmLadder) {
    const items = els.telmLadder.querySelectorAll('li');
    if (items[4]) items[4].textContent = `VERIFICAÇÃO · NOTA ${checkScore}/100`;
  }
  setEdge(5, 'run'); await step(5, stepMs(160));    // entrega
  playSfx('done');
  if (els.telmLat) els.telmLat.textContent = Math.round(performance.now() - t0) + ' ms';
  setStatus('ok', `ENTREGA CONCLUÍDA · OK · NOTA LOCAL ${checkScore}/100`);
  setAllEdges('done');
  emitSkillEvent('skill:end', { skillId: skillName, module, prompt });
  dashLogEntry('run', skillName, prompt);
  dashState.running = false;
  if (els.dashPlay) els.dashPlay.disabled = false;
}

/* ---- alternância FLUXO / GRAFO ---- */
const GRAPH_VIEW_KEY = 'skillstudio.graphview';

// Tela Cheia handler
const dashFullscreenBtn = document.getElementById('dashFullscreen');
dashFullscreenBtn.addEventListener('click', () => {
  const dash = document.getElementById('dashboardSection');
  if (!document.fullscreenElement) {
    dash.requestFullscreen().catch(err => alert(`Erro ao entrar em tela cheia: ${err.message}`));
    dash.classList.add('fullscreen');
  } else {
    document.exitFullscreen();
    dash.classList.remove('fullscreen');
  }
});

function dashSetMode(mode) {
  const isGraph = mode === 'graph';
  els.dashModes.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  if (els.flowWrap) els.flowWrap.hidden = isGraph;
  if (els.graphWrap) els.graphWrap.hidden = !isGraph;
  try { localStorage.setItem(GRAPH_VIEW_KEY, mode); } catch (_) {}
  if (isGraph) initGraphView();
}

/* ---- grafo estilo Obsidian (force-directed) ---- */
// v2: layouts salvos na v1 estavam colapsados no chão (bug do peso constante) —
// a chave nova faz o grafo re-semear na primeira carga após o conserto.
const GRAPH_LAYOUT_KEY = 'skillstudio.graphlayout.v2';
const GRAPH_COLORS = ['#00ff66', '#00ccff', '#ff00ff', '#ff9900', '#ff0066', '#ffd700', '#00ffbf', '#ff6b6b'];
const PHYS = {
  repulsion: 1000,    // força de repulsão de carga (reduzida de 1400: com a
                      // gravidade ao centro mais forte, menos empurrão p/ as bordas)
  linkDist: 105,      // comprimento de repouso da mola
  linkStrength: 0.06, // rigidez da mola (tensão)
  gravity: 0.020,     // atração suave ao centro (era 0.010: rede mais centrada,
                      // quase nenhum nó encostando no chão — validado em simulação)
  damping: 0.86,      // atrito por frame
  alphaDecay: 0.006,  // quão rápido a simulação "assenta"
  minAlpha: 0.04,     // ponto de assentamento: abaixo daqui a simulação
                      // congela (sem agitação residual — P0)
};
const graphState = {
  nodes: [], links: [], built: false, zoom: 1, panX: 0, panY: 0,
  dragging: null, dragOff: { x: 0, y: 0 },
  active: null, focus: null, animRaf: 0, alpha: 1, ticks: 0,
};

/* ---- barramento de eventos (fluxo ↔ grafo ↔ telemetria) ---- */
const SkillStudioBus = new EventTarget();
function emitSkillEvent(type, detail) {
  SkillStudioBus.dispatchEvent(new CustomEvent(type, { detail }));
}

function nodeRadius(n) { return n.kind === 'module' ? 24 : 10; }

function graphData() {
  const filtered = graphDataFiltered();
  if (filtered) return filtered;
  const skills = (state.data && state.data.skills) || [];
  const modMap = {};
  const modules = [];
  skills.forEach(s => {
    const m = s.module || 'outros';
    if (!modMap[m]) {
      modMap[m] = { id: 'mod:' + m, name: m, kind: 'module', count: 0 };
      modules.push(modMap[m]);
    }
    modMap[m].count++;
  });
  const nodes = modules.map(m => ({ ...m, r: nodeRadius(m), vx: 0, vy: 0, fixed: false }));
  const links = [];

  // amostra uniforme de skills: limite total de nós para ~120 (performance + legibilidade)
  const MAX_SKILLS = 99;
  const byMod = {};
  skills.forEach(s => {
    const m = s.module || 'outros';
    if (!byMod[m]) byMod[m] = [];
    byMod[m].push(s);
  });
  const modNames = Object.keys(byMod);
  let taken = 0;
  let pass = 0;
  const seen = new Set();
  while (taken < MAX_SKILLS && seen.size < skills.length) {
    let addedThisPass = 0;
    modNames.forEach(m => {
      const list = byMod[m];
      if (pass >= list.length) return;
      if (taken >= MAX_SKILLS) return;
      const s = list[pass];
      if (seen.has(s.id)) return;
      seen.add(s.id);
      const sid = 'sk:' + s.id;
      nodes.push({ id: sid, name: s.id, kind: 'skill', module: m, r: nodeRadius({ kind: 'skill' }), vx: 0, vy: 0, fixed: false });
      links.push({ source: 'mod:' + m, target: sid });
      taken++;
      addedThisPass++;
    });
    if (!addedThisPass) break;
    pass++;
  }
  return { nodes, links };
}

function nodeColor(node, colors) {
  if (node.kind === 'module') return colors[Math.abs(hashStr(node.name)) % colors.length];
  return colors[Math.abs(hashStr(node.module)) % colors.length];
}
function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return h;
}

function buildGraphLegend(colors) {
  if (!els.graphLegend) return;
  const items = graphState.nodes.filter(n => n.kind === 'module');
  els.graphLegend.innerHTML = items.slice(0, 8).map(m =>
    `<span class="lg-item"><span class="lg-dot" style="background:${nodeColor(m, colors)}"></span>${esc(m.name)}</span>`
  ).join('');
}

function initGraphView() {
  if (!els.graphSvg) return;
  if (!graphState.built) {
    const data = graphData();
    graphState.nodes = data.nodes;
    graphState.links = data.links;
    graphState.colors = GRAPH_COLORS;
    loadGraphLayout();
    buildNodeMap();
    buildGraphSvg();
    buildGraphLegend(GRAPH_COLORS);
    attachGraphDrag();
    attachGraphZoom();
    els.graphReset.addEventListener('click', resetGraphLayout);
  }
  const view = els.graphWrap && !els.graphWrap.hidden;
  if (view) {
    graphState.alpha = 1;
    ensureGraphLoop();
  }
  window.__graphState = graphState; // exposto para debug/automação
}

function buildGraphSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = els.graphSvg;
  svg.setAttribute('viewBox', '0 0 1000 560');
  svg.innerHTML = '';
  graphState.els = { links: {}, nodes: {} };
  const colors = graphState.colors;

  graphState.links.forEach((l, i) => {
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('class', 'g-link');
    svg.appendChild(line);
    graphState.els.links[i] = line;
  });

  graphState.nodes.forEach(n => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'g-node');
    g.setAttribute('data-id', n.id);
    const body = document.createElementNS(ns, 'circle');
    body.setAttribute('class', 'g-node-body');
    body.setAttribute('r', n.r);
    body.setAttribute('fill', 'rgba(10,12,16,0.92)');
    body.setAttribute('stroke', nodeColor(n, colors));
    body.setAttribute('stroke-width', n.kind === 'module' ? 2 : 1.2);
    g.appendChild(body);
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('class', 'g-node-title');
    t.textContent = n.kind === 'module' ? n.name.toUpperCase() : n.name;
    g.appendChild(t);
    if (n.kind === 'module') {
      const sub = document.createElementNS(ns, 'text');
      sub.setAttribute('class', 'g-node-sub');
      sub.textContent = n.count + ' skills';
      g.appendChild(sub);
    }
    const hint = document.createElementNS(ns, 'title');
    hint.textContent = (n.kind === 'module' ? 'Módulo: ' : 'Skill: ') + n.name;
    g.appendChild(hint);
    svg.appendChild(g);
    graphState.els.nodes[n.id] = { g, body };
  });

  graphState.active = null;
  graphState.built = true;
  applyGraphFocus();
  graphTick();
}

function positionNodeEl(n) {
  const el = graphState.els.nodes[n.id];
  if (!el) return;
  const isMod = n.kind === 'module';
  // nó em foco fica 50% maior para se destacar da vizinhança
  const r = n.r * (graphState.focus === n.id ? 1.5 : 1);
  el.g.setAttribute('transform', `translate(${n.x}, ${n.y})`);
  el.body.setAttribute('r', r);
  const t = el.g.querySelector('.g-node-title');
  t.setAttribute('x', 0);
  t.setAttribute('y', r + 13);
  const sub = el.g.querySelector('.g-node-sub');
  if (sub) { sub.setAttribute('x', 0); sub.setAttribute('y', r + 25); }
}

function refreshGraphPositions() {
  graphState.nodes.forEach(n => {
    if (graphState.els && graphState.els.nodes[n.id]) positionNodeEl(n);
  });
  graphState.links.forEach((l, i) => {
    const line = graphState.els.links[i];
    if (!line) return;
    const a = graphState.nodes.find(x => x.id === l.source);
    const b = graphState.nodes.find(x => x.id === l.target);
    if (!a || !b) return;
    line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
    line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
    const activeA = graphState.active && (graphState.active === a.id || graphState.active === b.id);
    line.classList.toggle('active', !!activeA);
  });
  applyGraphTransform();
}

function applyGraphTransform() {
  if (!els.graphSvg) return;
  els.graphSvg.style.transform = `translate(${graphState.panX}px, ${graphState.panY}px) scale(${graphState.zoom})`;
  els.graphSvg.style.transformOrigin = 'center center';
}

/* ---- física force-directed (repulsão + molas + gravidade + colisão) ---- */
const G_CX = 500, G_CY = 280;
let gNodeMap = null;

function buildNodeMap() {
  gNodeMap = new Map();
  graphState.nodes.forEach(n => gNodeMap.set(n.id, n));
}

function physicsStep() {
  const nodes = graphState.nodes;
  const a = graphState.alpha;

  // repulsão coulombiana entre todos os pares (O(n²))
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const A = nodes[i], B = nodes[j];
      let dx = A.x - B.x, dy = A.y - B.y;
      let d2 = dx * dx + dy * dy;
      if (d2 < 0.01) d2 = 0.01;
      const minD = A.r + B.r + 10;
      if (d2 < minD * minD) d2 = minD * minD; // não explode quando sobrepõe
      const d = Math.sqrt(d2);
      // nó ativo (bolinha acionada) sente repulsão reduzida: não é "jogado" aos cantos
      const repBoost = (A.id === graphState.active || B.id === graphState.active) ? 0.3 : 1;
      const f = (PHYS.repulsion / d2) * a * repBoost;
      const fx = (dx / d) * f, fy = (dy / d) * f;
      if (!A.fixed) { A.vx += fx; A.vy += fy; }
      if (!B.fixed) { B.vx -= fx; B.vy -= fy; }
    }
  }

  // molas nas arestas (tensão que mantém conectados)
  if (!gNodeMap) buildNodeMap();
  graphState.links.forEach(l => {
    const A = gNodeMap.get(l.source);
    const B = gNodeMap.get(l.target);
    if (!A || !B) return;
    let dx = B.x - A.x, dy = B.y - A.y;
    const d = Math.hypot(dx, dy) || 0.01;
    const f = (d - PHYS.linkDist) * PHYS.linkStrength * a;
    const fx = (dx / d) * f, fy = (dy / d) * f;
    if (!A.fixed) { A.vx += fx; A.vy += fy; }
    if (!B.fixed) { B.vx -= fx; B.vy -= fy; }
  });

  // gravidade ao centro + damping + integração
  // P0: NÃO há mais "peso" descendente constante. O antigo `n.vy += 0.5`
  // não era multiplicado por alpha, então quando a simulação esfriava
  // (alpha → minAlpha) as forças que seguravam os nós sumiam para ~4%
  // mas o peso continuava integral — a rede inteira desabava e ficava
  // empilhada no chão. Só a atração suave ao centro (escalada por alpha)
  // e as molas seguram a rede agora. O nó ativo puxa 2x para o centro,
  // sem o antigo empuxo de "balão".
  nodes.forEach(n => {
    if (n.fixed) return;
    const pull = n.id === graphState.active ? 2 : 1;
    n.vx += (G_CX - n.x) * PHYS.gravity * pull * a;
    n.vy += (G_CY - n.y) * PHYS.gravity * pull * a;
    n.vx *= PHYS.damping;
    n.vy *= PHYS.damping;

    const maxV = 3;
    if (n.vx > maxV) n.vx = maxV; else if (n.vx < -maxV) n.vx = -maxV;
    if (n.vy > maxV) n.vy = maxV; else if (n.vy < -maxV) n.vy = -maxV;
    n.x += n.vx;
    n.y += n.vy;
    // Barreira invisível (boundary) com margem de 50px
    n.x = Math.min(950, Math.max(50, n.x));
    n.y = Math.min(510, Math.max(50, n.y));
  });

  // resolução suave de colisão (nunca sobrepõem)
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const A = nodes[i], B = nodes[j];
      if (A.fixed && B.fixed) continue;
      let dx = A.x - B.x, dy = A.y - B.y;
      const minD = A.r + B.r + 6;
      const d = Math.hypot(dx, dy);
      if (d > 0.001 && d < minD) {
        const push = (minD - d) / d * 0.5;
        const px = dx * push, py = dy * push;
        if (!A.fixed) { A.x += px; A.y += py; }
        if (!B.fixed) { B.x -= px; B.y -= py; }
      }
    }
  }
}

function graphTick() {
  if (graphState.alpha > PHYS.minAlpha) {
    physicsStep();
    graphState.alpha *= (1 - PHYS.alphaDecay);
  }
  // P0: quando alpha chega ao mínimo a simulação CONGELA — nada de
  // physicsStep() com "agitação residual": sem forças rodando, a rede
  // fica assentada até a próxima interação (que reaquece via reheatGraph).
  refreshGraphPositions();
}

function ensureGraphLoop() {
  if (els.graphWrap && !els.graphWrap.hidden && !graphState.animRaf) {
    graphState.animRaf = requestAnimationFrame(graphTickLoop);
  }
}

// Reaquece a simulação e garante que o loop de animação esteja rodando.
// Use sempre que alpha for elevado (arraste, foco, destaque, reset).
function reheatGraph(alpha) {
  graphState.alpha = Math.max(graphState.alpha, alpha);
  ensureGraphLoop();
}

function graphTickLoop() {
  graphState.animRaf = 0;
  if (!els.graphWrap || els.graphWrap.hidden) return;
  graphTick();
  // Para o loop quando a rede assenta (alpha no mínimo) e ninguém está
  // arrastando: sem física rodando, o refresh a cada frame só gastaria bateria.
  // Qualquer interação reaquece e religa o loop via reheatGraph().
  if (graphState.alpha > PHYS.minAlpha || graphState.dragging) {
    graphState.animRaf = requestAnimationFrame(graphTickLoop);
  }
}

function loadGraphLayout() {
  try {
    const saved = JSON.parse(localStorage.getItem(GRAPH_LAYOUT_KEY) || 'null');
    if (saved && saved.nodes) {
      const map = {};
      saved.nodes.forEach(n => { map[n.id] = [n.x, n.y]; });
      graphState.nodes.forEach(n => { if (map[n.id]) { n.x = map[n.id][0]; n.y = map[n.id][1]; } });
      graphState.zoom = saved.zoom || 1;
      graphState.panX = saved.panX || 0;
      graphState.panY = saved.panY || 0;
      return;
    }
  } catch (_) {}
  seedGraphLayout();
}

function seedGraphLayout() {
  const mods = graphState.nodes.filter(n => n.kind === 'module');
  const skills = graphState.nodes.filter(n => n.kind === 'skill');
  mods.forEach((m, i) => {
    const angle = (i / Math.max(1, mods.length)) * Math.PI * 2;
    // Centraliza na parte superior (G_CX, G_CY - 120)
    m.x = G_CX + Math.cos(angle) * 140;
    m.y = (G_CY - 100) + Math.sin(angle) * 80;
  });
  const byMod = {};
  graphState.links.forEach(l => {
    const mod = typeof l.source === 'string' ? l.source : l.source.id;
    const sk = typeof l.target === 'string' ? l.target : l.target.id;
    if (!byMod[mod]) byMod[mod] = [];
    byMod[mod].push(sk);
  });
  skills.forEach(s => {
    const modId = 'mod:' + s.module;
    const list = byMod[modId] || [];
    const mod = graphState.nodes.find(n => n.id === modId);
    if (!mod) { s.x = G_CX; s.y = G_CY - 100; return; }
    const idx = list.indexOf(s.id);
    const total = list.length;
    const angle = total <= 1 ? 0 : (idx / total) * Math.PI * 2;
    s.x = mod.x + Math.cos(angle) * 40;
    s.y = mod.y + Math.sin(angle) * 40;
  });
}

function saveGraphLayout() {
  try {
    localStorage.setItem(GRAPH_LAYOUT_KEY, JSON.stringify({
      nodes: graphState.nodes.map(n => ({ id: n.id, x: Math.round(n.x), y: Math.round(n.y) })),
      zoom: graphState.zoom, panX: graphState.panX, panY: graphState.panY,
    }));
  } catch (_) {}
}

function resetGraphLayout() {
  graphState.nodes.forEach(n => { n.vx = 0; n.vy = 0; n.fixed = false; });
  seedGraphLayout();
  graphState.zoom = 1; graphState.panX = 0; graphState.panY = 0;
  clearGraphFocus();
  graphState.alpha = 1;
  ensureGraphLoop();
  refreshGraphPositions();
  saveGraphLayout();
}

function attachGraphDrag() {
  const svg = els.graphSvg;
  const pointers = new Map(); // pointerId -> {x, y} (client)
  let pinch = null; // {startDist, startZoom}
  let downInfo = null; // {id, x, y, t, pointerId} — para distinguir clique de arraste

  // Converte coordenadas do cliente para o espaço do grafo (viewBox 1000x560).
  const toGraph = (clientX, clientY) => {
    const rect = svg.getBoundingClientRect();
    const scaleX = 1000 / (rect.width / graphState.zoom);
    const scaleY = 560 / (rect.height / graphState.zoom);
    return { rect, scaleX, scaleY };
  };

  // Hover só faz sentido com mouse; no toque o pointermove é o arraste.
  svg.addEventListener('pointermove', (e) => {
    if (graphState.dragging || e.pointerType !== 'mouse') return;
    const g = e.target.closest('.g-node');
    const hoverId = g ? g.getAttribute('data-id') : null;
    graphState.nodes.forEach(n => {
      const el = graphState.els.nodes[n.id];
      if (!el) return;
      const hovered = n.id === hoverId;
      if (hovered !== el.g.classList.contains('hovered')) {
        el.g.classList.toggle('hovered', hovered);
        const isActive = hovered || (graphState.active && n.id === graphState.active);
        el.g.classList.toggle('active', !!isActive);
      }
    });
    graphTick();
  });
  svg.addEventListener('mouseleave', () => {
    graphState.nodes.forEach(n => {
      const el = graphState.els.nodes[n.id];
      if (el) {
        el.g.classList.remove('hovered');
        el.g.classList.toggle('active', n.id === graphState.active);
      }
    });
  });

  svg.addEventListener('pointerdown', (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      // Pinça: cancela o arraste de nó e inicia o zoom por pinça.
      if (graphState.dragging) {
        const g = graphState.els.nodes[graphState.dragging.id];
        if (g) g.g.classList.remove('dragging');
        graphState.dragging.fixed = false;
        graphState.dragging = null;
      }
      downInfo = null;
      const pts = [...pointers.values()];
      pinch = { startDist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), startZoom: graphState.zoom };
      return;
    }
    const g = e.target.closest('.g-node');
    downInfo = { id: g ? g.getAttribute('data-id') : null, x: e.clientX, y: e.clientY, t: performance.now(), pointerId: e.pointerId };
    if (!g) return; // toque no fundo: só registra para detectar o clique (limpar foco)
    e.preventDefault();
    const id = downInfo.id;
    const node = graphState.nodes.find(n => n.id === id);
    if (!node) return;
    const { rect, scaleX, scaleY } = toGraph(e.clientX, e.clientY);
    graphState.dragging = node;
    node.fixed = true;
    node.vx = 0; node.vy = 0;
    graphState.dragOff.x = (e.clientX - rect.left) * scaleX - node.x;
    graphState.dragOff.y = (e.clientY - rect.top) * scaleY - node.y;
    g.classList.add('dragging');
    setGraphActive(id);
  });

  window.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      const pts = [...pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (dist > 0 && pinch.startDist > 0) {
        graphState.zoom = Math.min(2.5, Math.max(0.4, pinch.startZoom * (dist / pinch.startDist)));
        applyGraphTransform();
      }
      return;
    }
    if (!graphState.dragging) return;
    const { rect, scaleX, scaleY } = toGraph(e.clientX, e.clientY);
    graphState.dragging.x = Math.min(995, Math.max(5, (e.clientX - rect.left) * scaleX - graphState.dragOff.x));
    graphState.dragging.y = Math.min(555, Math.max(5, (e.clientY - rect.top) * scaleY - graphState.dragOff.y));
    graphTick();
  });

  const endPointer = (e, cancelled) => {
    const wasPinch = !!pinch;
    pointers.delete(e.pointerId);
    if (pinch && pointers.size < 2) {
      pinch = null;
      if (wasPinch) saveGraphLayout();
    }
    const info = downInfo;
    downInfo = null;
    if (!graphState.dragging) {
      // Clique no fundo (sem arrastar nó): sai do foco e fecha o painel.
      if (!cancelled && info && info.id === null &&
        Math.hypot(e.clientX - info.x, e.clientY - info.y) < 6 &&
        performance.now() - info.t < 800) {
        clearGraphFocus();
        closeGraphDetail();
      }
      return;
    }
    const wasClick = !cancelled && info && info.pointerId === e.pointerId &&
      Math.hypot(e.clientX - info.x, e.clientY - info.y) < 6 &&
      performance.now() - info.t < 800;
    const id = graphState.dragging.id;
    const g = graphState.els.nodes[id];
    if (g) g.g.classList.remove('dragging');
    graphState.dragging.fixed = false;
    graphState.dragging = null;
    graphState.alpha = 1; // reaquece a rede: nós conectados "puxam" de volta
    ensureGraphLoop();
    saveGraphLayout();
    if (wasClick) handleGraphNodeClick(id);
  };
  window.addEventListener('pointerup', (e) => endPointer(e, false));
  window.addEventListener('pointercancel', (e) => endPointer(e, true));
}

function attachGraphZoom() {
  const svg = els.graphSvg;
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    graphState.zoom = Math.min(2.5, Math.max(0.4, graphState.zoom * (e.deltaY < 0 ? 1.1 : 0.9)));
    applyGraphTransform();
    saveGraphLayout();
  }, { passive: false });
}

function setGraphActive(id) {
  graphState.active = id;
  Object.keys(graphState.els.nodes).forEach(k => {
    const el = graphState.els.nodes[k];
    el.g.classList.toggle('active', k === id);
  });
  graphTick();
}

/* ---- modo foco (P1): clique num nó mostra só ele + vizinhos ---- */
// Vizinhança de foco: o nó + o módulo dele + as irmãs do mesmo módulo.
// (O grafo é uma estrela módulo→skill, então as irmãs só se alcançam via módulo;
// é a mesma vizinhança que o painel de detalhes mostra em CONEXÕES.)
function focusNeighborIds(id) {
  const node = graphState.nodes.find(n => n.id === id);
  if (!node) return new Set();
  const keep = new Set([id]);
  if (node.kind === 'module') {
    graphState.nodes.forEach(n => { if (n.kind === 'skill' && n.module === node.name) keep.add(n.id); });
  } else {
    keep.add('mod:' + node.module);
    graphState.nodes.forEach(n => { if (n.kind === 'skill' && n.module === node.module) keep.add(n.id); });
  }
  return keep;
}

function applyGraphFocus() {
  if (!graphState.els || !graphState.els.nodes) return;
  const focus = graphState.focus;
  const keep = focus ? focusNeighborIds(focus) : null;
  graphState.nodes.forEach(n => {
    const el = graphState.els.nodes[n.id];
    if (!el) return;
    el.g.classList.toggle('dimmed', !!keep && !keep.has(n.id));
    el.g.classList.toggle('focused', n.id === focus);
  });
  graphState.links.forEach((l, i) => {
    const line = graphState.els.links[i];
    if (!line) return;
    line.classList.toggle('dimmed', !!keep && !(keep.has(l.source) && keep.has(l.target)));
  });
}

function setGraphFocus(id) {
  graphState.focus = id;
  applyGraphFocus();
  refreshGraphPositions(); // atualiza o raio do nó em foco
}

function clearGraphFocus() {
  if (!graphState.focus) return;
  graphState.focus = null;
  applyGraphFocus();
  refreshGraphPositions();
}

// Abre o painel de detalhes do nó (skill ou módulo) pelo id do grafo.
function openDetailForNode(id) {
  if (id.startsWith('mod:')) openModuleDetail(id.slice(4), true);
  else if (id.startsWith('sk:')) openGraphDetail(id.slice(3), true);
}

// Clique (sem arrastar) num nó: foca + abre detalhes; 2º clique volta.
function handleGraphNodeClick(id) {
  if (graphState.focus === id) {
    clearGraphFocus();
    closeGraphDetail();
  } else {
    setGraphFocus(id);
    openDetailForNode(id);
  }
}

/* ---- destaque em tempo real (fluxo → grafo) ---- */
function highlightGraphNode(skillId, module) {
  const ids = ['sk:' + skillId, 'mod:' + (module || 'outros')];
  ids.forEach(id => {
    const el = graphState.els.nodes[id];
    if (!el) return;
    el.g.classList.add('pulse');
    setTimeout(() => el.g.classList.remove('pulse'), 2600);
  });
  // reaquece leve para dar vida ao nó destacado
  reheatGraph(0.6);
  graphTick();
}

SkillStudioBus.addEventListener('skill:start', e => {
  const { skillId, module } = e.detail;
  if (graphState.built) highlightGraphNode(skillId, module);
});
SkillStudioBus.addEventListener('skill:end', e => {
  const { skillId } = e.detail;
  graphState.nodes.forEach(n => {
    const el = graphState.els.nodes[n.id];
    if (el && n.id === 'sk:' + skillId) el.g.classList.add('just-run');
  });
  setTimeout(() => {
    graphState.nodes.forEach(n => {
      const el = graphState.els.nodes[n.id];
      if (el && n.id === 'sk:' + skillId) el.g.classList.remove('just-run');
    });
  }, 2000);
});

/* ---- painel de detalhe do grafo (duplo clique + navegação recursiva) ---- */
const DETAIL_KEY = 'skillstudio.graphDetail';
const detailState = { trail: [] };

function findSkillById(id) {
  return (state.data && state.data.skills.find(s => s.id === id)) || null;
}
function execSkillsSet() {
  const set = new Set();
  try {
    const arr = JSON.parse(localStorage.getItem(EXEC_KEY) || '[]');
    arr.forEach(e => { if (e.skill) set.add(e.skill); });
  } catch (_) {}
  if (dashState && dashState.currentSkill) set.add(dashState.currentSkill);
  return set;
}
function skillIsExecuted(id) {
  return execSkillsSet().has(id);
}
function siblingSkills(skill) {
  if (!skill || !skill.module) return [];
  return (state.data && state.data.skills
    .filter(s => s.module === skill.module && s.id !== skill.id)
    .slice(0, 8)) || [];
}

function openGraphDetail(skillId, pushTrail = true) {
  window.__ogd = (window.__ogd || 0) + 1;
  const s = findSkillById(skillId);
  if (!s) { window.__ogdRet = 'no skill'; return; }
  if (pushTrail) {
    const last = detailState.trail[detailState.trail.length - 1];
    if (last !== s.id) {
      detailState.trail.push(s.id);
      detailState.trail = detailState.trail.slice(-6);
    }
  }
  try { localStorage.setItem(DETAIL_KEY, s.id); } catch (_) {}

  els.detailKindLabel.textContent = s.origin === 'autoral' ? 'SKILL AUTORAL' : 'SKILL ECC';
  els.detailTitle.textContent = s.id;
  els.detailDesc.textContent = s.description || 'sem descrição';
  els.detailRunBtn.hidden = false;
  els.detailRunBtn.dataset.skill = s.id;
  const meta = [
    s.module ? `MÓDULO: ${s.module}` : '',
    s.cost ? `CUSTO: ${s.cost}` : '',
    s.stability ? `ESTABILIDADE: ${s.stability}` : '',
    skillIsExecuted(s.id) ? '● EXECUTADA' : '○ NUNCA EXECUTADA',
  ].filter(Boolean).join(' · ');
  els.detailMeta.innerHTML = esc(meta);

  const triggers = s.triggers || [];
  els.detailTriggers.innerHTML = triggers.length
    ? `<span class="telm-lbl">GATILHOS</span><p class="detail-trig-txt">${esc(triggers.slice(0, 3).join(' · '))}</p>`
    : '';

  // conexões: módulo pai + irmãs
  const conns = [];
  if (s.module) {
    const modNode = graphState.nodes.find(n => n.id === 'mod:' + s.module);
    if (modNode) conns.push({ id: 'mod:' + s.module, label: 'MÓDULO · ' + s.module.toUpperCase(), kind: 'module', isModule: true });
  }
  siblingSkills(s).forEach(sk => conns.push({ id: sk.id, label: sk.id, kind: 'skill' }));
  els.detailLinks.innerHTML = conns.length ? conns.map(c => `
    <li>
      <button class="conn-btn ${c.isModule ? 'conn-mod' : ''}" data-conn="${esc(c.id)}" data-kind="${c.kind}">
        ${esc(c.label)}
      </button>
    </li>`).join('') : '<li>sem conexões diretas no grafo atual</li>';

  els.detailCrumb.innerHTML = detailState.trail.map((id, i) =>
    i === detailState.trail.length - 1
      ? `<span class="crumb-cur">${esc(id)}</span>`
      : `<button class="crumb" data-crumb="${i}">${esc(id)}</button>`
  ).join(' <span class="crumb-sep">›</span> ');

  els.detailPanel.hidden = false;
  window.__ogdHiddenSet = true;
  if (graphState.built) {
    setGraphActive('sk:' + s.id);
    highlightGraphNode(s.id, s.module);
  }
  dashLogEntry('view', s.id, (s.description || '').slice(0, 60));
  window.__ogdDone = true;
}
function closeGraphDetail() {
  detailState.trail = [];
  els.detailPanel.hidden = true;
  try { localStorage.removeItem(DETAIL_KEY); } catch (_) {}
  clearGraphFocus();
  if (graphState.built) setGraphActive(null);
}
function jumpGraphCrumb(i) {
  detailState.trail = detailState.trail.slice(0, i + 1);
  const id = detailState.trail[i];
  if (id && id.startsWith('mod:')) {
    openModuleDetail(id.slice(4), false);
  } else {
    openGraphDetail(id, false);
  }
}
function openModuleDetail(module, pushTrail = true) {
  const modNode = graphState.nodes.find(n => n.id === 'mod:' + module);
  if (!modNode) return;
  if (pushTrail) {
    const last = detailState.trail[detailState.trail.length - 1];
    if (last !== 'mod:' + module) {
      detailState.trail.push('mod:' + module);
      detailState.trail = detailState.trail.slice(-6);
    }
  }
  try { localStorage.setItem(DETAIL_KEY, 'mod:' + module); } catch (_) {}

  const skills = (state.data && state.data.skills.filter(s => s.module === module)) || [];
  els.detailKindLabel.textContent = 'MÓDULO';
  els.detailTitle.textContent = module.toUpperCase();
  els.detailDesc.textContent = `${skills.length} skills neste módulo. Clique em uma para ver os detalhes.`;
  els.detailRunBtn.hidden = true;
  els.detailMeta.innerHTML = '';
  els.detailTriggers.innerHTML = '';
  els.detailLinks.innerHTML = skills.slice(0, 10).map(s => `
    <li><button class="conn-btn" data-conn="${esc(s.id)}" data-kind="skill">${esc(s.id)}</button></li>`).join('') ||
    '<li>sem skills neste módulo</li>';

  els.detailCrumb.innerHTML = detailState.trail.map((id, i) =>
    i === detailState.trail.length - 1
      ? `<span class="crumb-cur">${esc(id)}</span>`
      : `<button class="crumb" data-crumb="${i}">${esc(id)}</button>`
  ).join(' <span class="crumb-sep">›</span> ');

  els.detailPanel.hidden = false;
  if (graphState.built) {
    setGraphActive('mod:' + module);
    highlightGraphNode('', module);
  }
}

els.detailCloseGraph.addEventListener('click', closeGraphDetail);
els.detailRunBtn.addEventListener('click', () => {
  const id = els.detailRunBtn.dataset.skill;
  if (!id) return;
  runSkillFromCard(id);
});
els.detailLinks.addEventListener('click', e => {
  const btn = e.target.closest('.conn-btn');
  if (!btn) return;
  const id = btn.dataset.conn;
  const kind = btn.dataset.kind;
  if (kind === 'module' || id.startsWith('mod:')) openModuleDetail(id.replace('mod:', ''), true);
  else openGraphDetail(id, true);
});
els.detailCrumb.addEventListener('click', e => {
  const crumb = e.target.closest('.crumb');
  if (crumb) jumpGraphCrumb(Number(crumb.dataset.crumb));
});

/* ---- auto-run (execução contínua) ---- */
const AUTO_KEY = 'skillstudio.auto';
const AUTO_INTERVAL_KEY = 'skillstudio.autoInterval';
let autoState = { on: false, timer: null, running: false };

function syncAutoUI() {
  els.dashAuto.classList.toggle('active', autoState.on);
  els.dashAuto.textContent = autoState.on ? '■ PARAR' : '↻ AUTO';
}
function autoLoop() {
  if (!autoState.on) return;
  if (dashState.running) {
    autoState.timer = setTimeout(autoLoop, 400);
    return;
  }
  dashRun();
  const intervalMs = Math.max(4, parseInt(els.dashAutoInterval.value || '8', 10)) * 1000;
  autoState.timer = setTimeout(autoLoop, intervalMs);
}
function toggleAutoRun() {
  autoState.on = !autoState.on;
  try { localStorage.setItem(AUTO_KEY, autoState.on ? '1' : '0'); } catch (_) {}
  syncAutoUI();
  if (autoState.on) {
    if (dashState.running) return;
    dashRun();
    const intervalMs = Math.max(4, parseInt(els.dashAutoInterval.value || '8', 10)) * 1000;
    autoState.timer = setTimeout(autoLoop, intervalMs);
  } else {
    clearTimeout(autoState.timer);
    autoState.timer = null;
  }
}
els.dashAuto.addEventListener('click', toggleAutoRun);
els.dashAutoInterval.addEventListener('change', () => {
  try { localStorage.setItem(AUTO_INTERVAL_KEY, els.dashAutoInterval.value); } catch (_) {}
});

/* ---- filtro do grafo: TODAS / EXECUTADAS ---- */
let graphFilter = 'all';
function rebuildGraph() {
  // preserva nós fixos (arrastados) para módulos já existentes
  const saved = {};
  graphState.nodes.forEach(n => { if (n.fixed) saved[n.id] = { x: n.x, y: n.y }; });
  const data = graphData();
  graphState.nodes = data.nodes;
  graphState.links = data.links;
  graphState.focus = null; // o conjunto de nós mudou: o foco antigo não vale mais
  Object.keys(saved).forEach(id => {
    const n = graphState.nodes.find(x => x.id === id);
    if (n) { n.x = saved[id].x; n.y = saved[id].y; n.fixed = true; }
  });
  graphState.built = false;
  loadGraphLayout();
  buildNodeMap();
  buildGraphSvg();
  buildGraphLegend(graphState.colors || GRAPH_COLORS);
  if (els.graphWrap && !els.graphWrap.hidden) {
    graphState.alpha = 1;
    ensureGraphLoop();
  }
}
function setGraphFilter(mode) {
  graphFilter = mode;
  els.gfilterAll.classList.toggle('active', mode === 'all');
  els.gfilterExec.classList.toggle('active', mode === 'exec');
  try { localStorage.setItem('skillstudio.graphfilter', mode); } catch (_) {}
  rebuildGraph();
  if (mode === 'exec') {
    const set = execSkillsSet();
    const count = graphState.nodes.filter(n => n.kind === 'skill' && set.has(n.name)).length;
    const mods = graphState.nodes.filter(n => n.kind === 'module');
    els.gfilterExec.textContent = `EXECUTADAS (${count} / ${set.size})`;
  } else {
    const total = (state.data && state.data.skills.length) || 0;
    els.gfilterExec.textContent = 'EXECUTADAS';
    els.gfilterAll.textContent = `TODAS (${total})`;
  }
}
els.gfilterAll.addEventListener('click', () => setGraphFilter('all'));
els.gfilterExec.addEventListener('click', () => setGraphFilter('exec'));

// Filtro aplica apenas skills executadas
function graphDataFiltered() {
  if (graphFilter === 'exec') {
    const set = execSkillsSet();
    const skills = (state.data && state.data.skills.filter(s => set.has(s.id))) || [];
    if (!skills.length) return { nodes: [], links: [] };
    const mods = [...new Set(skills.map(s => s.module).filter(Boolean))];
    const nodes = mods.map(m => ({ id: 'mod:' + m, name: m, kind: 'module', count: skills.filter(s => s.module === m).length, r: nodeRadius({ kind: 'module' }), vx: 0, vy: 0, fixed: false }));
    skills.forEach(s => {
      const m = s.module || 'outros';
      nodes.push({ id: 'sk:' + s.id, name: s.id, kind: 'skill', module: m, r: nodeRadius({ kind: 'skill' }), vx: 0, vy: 0, fixed: false });
    });
    const links = skills.map(s => ({ source: 'mod:' + (s.module || 'outros'), target: 'sk:' + s.id }));
    return { nodes, links };
  }
  return null;
}

/* ---- catálogo → disparar skill no fluxo ---- */
function runSkillFromCard(skillId) {
  showSection('dashboard');
  dashSetMode('flow');
  dashRun(skillId);
}

async function loadMusic() {
  const res = await fetch('data/music.json');
  musicState.tracks = await res.json();
  shuffledTracks = [...musicState.tracks];
  for (let i = shuffledTracks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledTracks[i], shuffledTracks[j]] = [shuffledTracks[j], shuffledTracks[i]];
  }
  
  // Carregar playlist do YouTube
  try {
    const ytRes = await fetch('assets/playlist.json');
    const ytData = await ytRes.json();
    ytPlaylist = ytData.tracks || [];
    ytShuffledTracks = [...ytPlaylist];
    for (let i = ytShuffledTracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ytShuffledTracks[i], ytShuffledTracks[j]] = [ytShuffledTracks[j], ytShuffledTracks[i]];
    }
  } catch (e) {
    console.warn('Não foi possível carregar playlist do YouTube:', e);
  }
}

function fmtSec(s) {
  const m = Math.floor(s / 60), r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
}

// YouTube IFrame API ready callback
window.onYouTubeIframeAPIReady = function() {
  musicState.ytReady = true;
  console.log('YouTube IFrame API pronto');
};

// Garantir caso a API já tenha carregado antes do script app.js
if (window.YT && window.YT.Player) {
  musicState.ytReady = true;
}

function updateNowPlaying() {
  const np = els.nowPlaying;
  const audio = musicState.audio;
  const ytPlayer = musicState.ytPlayer;
  const track = shuffledTracks[musicState.currentIndex];
  const ytTrack = ytShuffledTracks[musicState.currentIndex];
  
  if (!np) return;
  
  // Se estiver tocando YouTube
  if (ytPlayer && ytTrack) {
    const playerState = ytPlayer.getPlayerState();
    if (playerState === -1 || playerState === 0 || playerState === 2 || playerState === 5) {
      // Não tocando (unstarted, ended, paused, cued)
      np.hidden = true;
      document.getElementById('musicBtn').classList.remove('global-playing');
      return;
    }
    np.hidden = false;
    els.npTitle.textContent = ytTrack.title;
    if (els.npTitleDup) els.npTitleDup.textContent = ytTrack.title;
    const currentTime = ytPlayer.getCurrentTime() || 0;
    els.npTime.textContent = `${fmtSec(currentTime)} / ${ytTrack.duration}`;
    document.getElementById('musicBtn').classList.add('global-playing');
    return;
  }
  
  // Se estiver tocando áudio local
  if (!audio || !track || audio.paused) {
    np.hidden = true;
    document.getElementById('musicBtn').classList.remove('global-playing');
    return;
  }
  np.hidden = false;
  els.npTitle.textContent = track.title;
  if (els.npTitleDup) els.npTitleDup.textContent = track.title;
  els.npTime.textContent = `${fmtSec(audio.currentTime || 0)} / ${track.duration}`;
  document.getElementById('musicBtn').classList.add('global-playing');
}

function stopPlayback() {
  // Parar YouTube
  if (musicState.ytPlayer) {
    try {
      musicState.ytPlayer.stopVideo();
      musicState.ytPlayer.destroy();
    } catch (e) {}
    musicState.ytPlayer = null;
  }
  
  // Parar áudio local
  const a = musicState.audio;
  if (a) { a.pause(); a.currentTime = 0; musicState.audio = null; }
  
  musicState.currentIndex = -1;
  updateNowPlaying();
}

function playIndex(i) {
  // Verificar se é YouTube ou local
  const ytTrack = ytShuffledTracks[i];
  const localTrack = shuffledTracks[i];
  
  // Se tem YouTube e a API está pronta, usar YouTube
  if (ytTrack && musicState.ytReady) {
    stopPlayback();
    musicState.currentIndex = i;
    
    // Criar player do YouTube
    musicState.ytPlayer = new YT.Player('yt-player-container', {
      height: '0',
      width: '0',
      videoId: ytTrack.id,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
        showinfo: 0
      },
      events: {
        onReady: function(event) {
          event.target.setVolume(Math.round((isMuted ? 0 : volLevel) * 100));
          event.target.playVideo();
          updateNowPlaying();
        },
        onStateChange: function(event) {
          if (event.data === YT.PlayerState.ENDED) {
            playNext();
          } else if (event.data === YT.PlayerState.PAUSED) {
            updateNowPlaying();
          }
          updateNowPlaying();
        },
        onError: function() {
          console.error('Erro ao tocar vídeo do YouTube:', ytTrack.id);
          musicState.ytPlayer = null;
          musicState.currentIndex = -1;
          updateNowPlaying();
        }
      }
    });
    return;
  }
  
  // Fallback para áudio local
  const track = localTrack;
  if (!track) return;
  stopPlayback();
  musicState.currentIndex = i;
  const audio = new Audio(track.url || `assets/music/${track.file}`);
  audio.volume = isMuted ? 0 : volLevel;
  musicState.audio = audio;
  audio.addEventListener('timeupdate', () => updateNowPlaying());
  audio.addEventListener('ended', () => playNext());
  audio.addEventListener('pause', () => { if (musicState.audio === audio && !audio.ended) updateNowPlaying(); });
  audio.play().catch(() => { musicState.audio = null; musicState.currentIndex = -1; updateNowPlaying(); });
}

function playNext() {
  const maxLen = Math.max(shuffledTracks.length, ytShuffledTracks.length);
  if (maxLen === 0) return;
  const next = (musicState.currentIndex + 1) % maxLen;
  playIndex(next);
}

function skipNext() {
  if (musicState.currentIndex >= 0) {
    playNext();
  } else if (shuffledTracks.length || ytShuffledTracks.length) {
    playIndex(0);
  }
}

function skipPrev() {
  if (musicState.currentIndex > 0) {
    playIndex(musicState.currentIndex - 1);
  } else if (shuffledTracks.length || ytShuffledTracks.length) {
    playIndex(0);
  }
}

// botão MÚSICA = play/pause global (1º clique inicia playlist; demais alternam pause/resume)
function toggleGlobalPlayback() {
  // Verificar YouTube primeiro
  if (musicState.ytPlayer) {
    const playerState = musicState.ytPlayer.getPlayerState();
    if (playerState === 1) {
      // Tocando - pausar
      musicState.ytPlayer.pauseVideo();
      updateNowPlaying();
      return;
    } else if (playerState === 2) {
      // Pausado - retomar
      musicState.ytPlayer.playVideo();
      updateNowPlaying();
      return;
    }
  }
  
  // Verificar áudio local
  const audio = musicState.audio;
  if (audio && !audio.paused) {
    audio.pause();
    updateNowPlaying();
    return;
  }
  if (audio && audio.paused && audio.currentTime > 0 && !audio.ended) {
    audio.play().then(updateNowPlaying);
    return;
  }
  
  // nada tocando: inicia em faixa aleatória (preferir YouTube se disponível)
  const maxLen = Math.max(shuffledTracks.length, ytShuffledTracks.length);
  if (!maxLen) return;
  playIndex(Math.floor(Math.random() * maxLen));
}

/* ---- eventos ---- */
document.getElementById('prevBtn').addEventListener('click', skipPrev);
document.getElementById('nextBtn').addEventListener('click', skipNext);

if (els.volRange) {
  els.volRange.addEventListener('input', () => {
    volLevel = parseFloat(els.volRange.value) / 100;
    if (isMuted) { isMuted = false; try { localStorage.removeItem(MUTE_KEY); } catch (_) {} }
    applyVolume(volLevel);
  });
}
if (els.muteBtn) {
  els.muteBtn.addEventListener('click', toggleMute);
}

els.search.addEventListener('input', () => {
  state.query = els.search.value;
  render();
});
els.chips.forEach(chip => chip.addEventListener('click', () => {
  els.chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  state.filter = chip.dataset.filter;
  render();
}));
if (els.catChips) {
  els.catChips.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    [...els.catChips.querySelectorAll('.chip')].forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.category = chip.dataset.category;
    render();
  });
}
if (els.packsSection) {
  els.packsSection.addEventListener('click', e => {
    const btn = e.target.closest('.pack-skill');
    if (btn) openDetail(btn.dataset.id);
  });
}
els.moduleFilter.addEventListener('change', () => { state.module = els.moduleFilter.value; render(); });
els.sort.addEventListener('change', () => { state.sort = els.sort.value; render(); });

els.grid.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (card) openDetail(card.dataset.id);
});
els.grid.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.classList.contains('card')) openDetail(e.target.dataset.id);
});
els.detailClose.addEventListener('click', closeDetail);
els.backdrop.addEventListener('click', closeDetail);
els.guideBtn.addEventListener('click', () => openGuide());
els.guideIniBtn.addEventListener('click', () => openGuide('data/guia-instalacao-iniciantes.md'));
els.guideClose.addEventListener('click', closeGuide);
if (els.avatar) {
  els.avatar.addEventListener('click', () => {
    els.avatarDetail.classList.add('open');
    els.avatarDetail.setAttribute('aria-hidden', 'false');
    els.backdrop.hidden = false;
  });
}
if (els.avatarDetailClose) {
  els.avatarDetailClose.addEventListener('click', () => {
    els.avatarDetail.classList.remove('open');
    els.avatarDetail.setAttribute('aria-hidden', 'true');
    els.backdrop.hidden = true;
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!els.guideOverlay.hidden) { closeGuide(); return; }
    if (els.avatarDetail && els.avatarDetail.classList.contains('open')) {
      els.avatarDetail.classList.remove('open');
      els.avatarDetail.setAttribute('aria-hidden', 'true');
      els.backdrop.hidden = true;
      return;
    }
    closeDetail();
  }
  if (e.key === '/' && document.activeElement !== els.search) {
    e.preventDefault();
    els.search.focus();
  }
});
els.detailContent.addEventListener('click', e => {
  const runBtn = e.target.closest('[data-run-skill]');
  if (runBtn) {
    const skillId = runBtn.dataset.runSkill;
    closeDetail();
    runSkillFromCard(skillId);
    return;
  }
  const btn = e.target.closest('.copy-btn');
  if (btn) {
    const detailTitle = els.detailContent.querySelector('h1');
    const skillName = detailTitle ? detailTitle.textContent : '';
    dashLogEntry('copy', skillName);
    navigator.clipboard.writeText(btn.dataset.copy);
    btn.textContent = 'COPIADO ✓';
    setTimeout(() => { btn.textContent = 'COPIAR'; }, 1500);
  }
});

els.modeToggle.addEventListener('click', e => {
  const btn = e.target.closest('.mt-btn');
  if (!btn) return;
  els.modeToggle.querySelectorAll('.mt-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  setClima(btn.dataset.mode);
});

els.animToggle.addEventListener('click', e => {
  const btn = e.target.closest('.mt-btn');
  if (!btn) return;
  els.animToggle.querySelectorAll('.mt-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  animMode = btn.dataset.anim;
  try { localStorage.setItem('animMode', animMode); } catch (_) {}
  buildLyricAnim();
  const color = COLORS[state.clima];
  lyricSprites.forEach(sp => sp.material.color.setHex(color));
});

els.sectionNav.forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.sec === 'music') {
    toggleGlobalPlayback();
  } else {
    showSection(btn.dataset.sec);
  }
}));

els.dashModes.forEach(btn => btn.addEventListener('click', () => {
  dashSetMode(btn.dataset.mode);
}));

els.themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
});

(function detectLocale() {
  const lang = (navigator.language || 'pt-BR').toLowerCase();
  if (lang.startsWith('pt')) return; // já em português
  const supported = { en: 'en', es: 'es', fr: 'fr', de: 'de', it: 'it', ja: 'ja' };
  const code = supported[lang.split('-')[0]];
  if (!code) return;
  const banner = document.createElement('div');
  banner.className = 'lang-banner';
  banner.innerHTML = `Este site está em PT-BR. <a href="#" id="gtr">Traduzir para ${code.toUpperCase()}</a> automáticamente.`;
  document.body.appendChild(banner);
  document.getElementById('gtr').addEventListener('click', e => {
    e.preventDefault();
    const url = `https://translate.google.com/translate?hl=${code}&sl=pt&tl=${code}&u=${encodeURIComponent(location.href)}`;
    window.open(url, '_blank');
  });
})();

/* ---- boot ---- */
function syncAnimModeUI() {
  const btn = els.animToggle.querySelector(`[data-anim="${animMode}"]`);
  if (btn) {
    els.animToggle.querySelectorAll('.mt-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
}

(function initAnimMode() {
  const qs = new URLSearchParams(location.search).get('mode');
  if (qs && ['A', 'B', 'C'].includes(qs)) {
    animMode = qs;
  } else {
    try {
      const saved = localStorage.getItem('animMode');
      if (saved && ['A', 'B', 'C'].includes(saved)) animMode = saved;
    } catch (_) {}
  }
})();

Promise.all([load(), loadMusic()]).then(() => {
  loadVolumePrefs();
  syncVolUI();
  syncAnimModeUI();
  initThree();
  setClima('subtle');

  try {
    const savedMode = localStorage.getItem(GRAPH_VIEW_KEY);
    if (savedMode === 'graph') dashSetMode('graph');
  } catch (_) {}

  // restaura estado do dashboard (filtro, auto-run, detalhe)
  try {
    const savedFilter = localStorage.getItem('skillstudio.graphfilter');
    if (savedFilter === 'exec') setGraphFilter('exec');
    const savedAuto = localStorage.getItem(AUTO_KEY);
    if (savedAuto === '1') { autoState.on = true; syncAutoUI(); }
    const savedInterval = localStorage.getItem(AUTO_INTERVAL_KEY);
    if (savedInterval && els.dashAutoInterval) els.dashAutoInterval.value = savedInterval;
    const savedDetail = localStorage.getItem(DETAIL_KEY);
    if (savedDetail) {
      if (savedDetail.startsWith('mod:')) openModuleDetail(savedDetail.slice(4), true);
      else openGraphDetail(savedDetail, true);
    }
  } catch (_) {}

  // Atualizar nowPlaying periodicamente quando YouTube está tocando
  setInterval(() => {
    if (musicState.ytPlayer && musicState.ytPlayer.getPlayerState() === 1) {
      updateNowPlaying();
    }
  }, 1000);
}).catch(err => {
  els.status.textContent = 'erro ao carregar catálogo: ' + err.message;
});
