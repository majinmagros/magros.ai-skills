#!/usr/bin/env node
/**
 * build-catalog.js — gera docs/data/skills.json a partir do repo.
 * Lê: cada skills/<id>/SKILL.md (frontmatter + corpo), manifests/install-modules.json (módulo/custo),
 * manifests/skills-autorais.json (lista curada, fonte única — mesma de scripts/ci/count-skills.js).
 * Preserva category/category2 do catálogo anterior por id (a classificação por área é
 * curadoria manual — sem isso, cada regeneração apagaria as categorias).
 * Sincroniza os contadores do README.md (seção Conteúdo) com os números gerados.
 * Uso: node scripts/build-catalog.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SKILLS_DIR = path.join(ROOT, 'skills');
const MANIFEST = path.join(ROOT, 'manifests', 'install-modules.json');
const AUTORAIS_MANIFEST = path.join(ROOT, 'manifests', 'skills-autorais.json');
const README_FILE = path.join(ROOT, 'README.md');
const ADOPT_FILE = path.join(ROOT, 'docs', 'corporate', 'adopt.md');
const OUT_DIR = path.join(ROOT, 'docs', 'data');
const OUT_FILE = path.join(OUT_DIR, 'skills.json');

const AUTORAIS = new Set(
  JSON.parse(fs.readFileSync(AUTORAIS_MANIFEST, 'utf8').replace(/^\uFEFF/, '')).skills || []
);

function parseFrontmatter(content) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!m) return { fm: {}, body: content };
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/\s+#.*$/, '').trim();
  }
  return { fm, body: content.slice(m[0].length).trim() };
}

function slugify(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const modById = new Map(manifest.modules.map(m => [m.id, m]));
  const skillToModule = {};
  for (const mod of manifest.modules) {
    for (const p of mod.paths) {
      const m = p.match(/^skills\/([^/]+)$/);
      if (m) skillToModule[m[1]] = mod;
    }
  }

  const skills = [];
  // Categorias por área são curadoria manual (campo category/category2 no
  // catálogo). Preservar por id para a regeneração não apagá-las.
  const prevCategories = new Map();
  if (fs.existsSync(OUT_FILE)) {
    try {
      const prev = JSON.parse(fs.readFileSync(OUT_FILE, 'utf8'));
      for (const s of prev.skills || []) {
        if (s.category) prevCategories.set(s.id, { category: s.category, category2: s.category2 || null });
      }
    } catch { /* catálogo anterior ilegível — categorias não preservadas */ }
  }
  for (const dir of fs.readdirSync(SKILLS_DIR, { withFileTypes: true })) {
    if (!dir.isDirectory() || dir.name.startsWith('.')) continue;
    const skillMd = path.join(SKILLS_DIR, dir.name, 'SKILL.md');
    if (!fs.existsSync(skillMd)) continue;
    const content = fs.readFileSync(skillMd, 'utf8');
    const { fm, body } = parseFrontmatter(content);
    const mod = skillToModule[dir.name];
    const isAutoral = AUTORAIS.has(dir.name);
    const skill = {
      id: dir.name,
      name: fm.name || dir.name,
      description: fm.description || '',
      origin: isAutoral ? 'autoral' : (fm.metadata === 'ECC' || mod ? 'ecc' : 'ecc'),
      module: mod ? mod.id : null,
      cost: mod ? mod.cost : null,
      stability: mod ? mod.stability : null,
      defaultInstall: mod ? mod.defaultInstall : null,
      body,
      github: `https://github.com/majinmagros/magros.ai-skills/tree/master/skills/${dir.name}`
    };
    const prev = prevCategories.get(dir.name);
    if (prev) {
      skill.category = prev.category;
      if (prev.category2) skill.category2 = prev.category2;
    }
    skills.push(skill);
  }

  skills.sort((a, b) => a.id.localeCompare(b.id));
  const out = {
    generatedAt: new Date().toISOString(),
    repo: 'majinmagros/magros.ai-skills',
    counts: {
      total: skills.length,
      autorais: skills.filter(s => s.origin === 'autoral').length,
      ecc: skills.filter(s => s.origin === 'ecc').length,
      modules: new Set(skills.map(s => s.module).filter(Boolean)).size
    },
    skills
  };

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(out, null, 2), 'utf8');
  console.log(`OK: ${out.counts.total} skills (${out.counts.autorais} autorais, ${out.counts.ecc} ECC) -> ${path.relative(ROOT, OUT_FILE)}`);
  syncReadmeCounts(out.counts);
}

/**
 * Reescreve os 3 contadores da seção Conteúdo do README.md com os números
 * gerados (fonte única: este catálogo). Auto-cura a defasagem README vs real.
 */
function syncReadmeCounts(counts) {
  if (!fs.existsSync(README_FILE)) {
    console.log('README.md ausente, contadores não sincronizados');
    return;
  }
  const raw = fs.readFileSync(README_FILE, 'utf8');
  const bom = raw.startsWith('\uFEFF') ? '\uFEFF' : '';
  const text = bom ? raw.slice(1) : raw;
  const rules = [
    [/^- \*\*\d+ `SKILL\.md`\*\* no total/m, `- **${counts.total} \`SKILL.md\`** no total`],
    [/^- \*\*\d+\*\* herdadas do upstream ECC/m, `- **${counts.ecc}** herdadas do upstream ECC`],
    [/^- \*\*\d+ autorais\*\* \(/m, `- **${counts.autorais} autorais** (`],
    [/# todas as skills \(\d+ ECC \+ \d+ autorais/, `# todas as skills (${counts.ecc} ECC + ${counts.autorais} autorais`],
  ];
  let updated = text;
  let applied = 0;
  for (const [re, replacement] of rules) {
    if (re.test(updated)) {
      updated = updated.replace(re, replacement);
      applied++;
    }
  }
  if (updated !== text) {
    fs.writeFileSync(README_FILE, bom + updated, 'utf8');
  }
  console.log(`README.md: ${applied}/4 contadores sincronizados (total=${counts.total}, ecc=${counts.ecc}, autorais=${counts.autorais})`);
  syncAdoptCounts(counts);
}

/**
 * Sincroniza os contadores de docs/corporate/adopt.md (mesma fonte única).
 */
function syncAdoptCounts(counts) {
  if (!fs.existsSync(ADOPT_FILE)) return;
  const raw = fs.readFileSync(ADOPT_FILE, 'utf8');
  const bom = raw.startsWith('\uFEFF') ? '\uFEFF' : '';
  const text = bom ? raw.slice(1) : raw;
  const rules = [
    [/\*\*\d+ SKILL\.md validados\*\*/, `**${counts.total} SKILL.md validados**`],
    [/(\d+) herdadas \+ (\d+) autorais/, `${counts.ecc} herdadas + ${counts.autorais} autorais`],
  ];
  let updated = text;
  let applied = 0;
  for (const [re, replacement] of rules) {
    if (re.test(updated)) {
      updated = updated.replace(re, replacement);
      applied++;
    }
  }
  // Linha da árvore do README principal (formato distinto, mesmo número).
  if (updated !== text) {
    fs.writeFileSync(ADOPT_FILE, bom + updated, 'utf8');
  }
  console.log(`adopt.md: ${applied}/2 contadores sincronizados`);
}

main();
