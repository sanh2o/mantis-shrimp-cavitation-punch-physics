import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bernoulliDropKpa, cavOnsetSpeedMs, cavitationIndex } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.strikers.map(s => ({ ...s, dp: bernoulliDropKpa(s.v_ms), idx: cavitationIndex(s.v_ms, 2) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['striker,speed_ms,dp_kpa,cav_ratio_2m', ...rows.map(r => `"${r.name}",${r.v_ms},${r.dp.toFixed(1)},${r.idx.toFixed(3)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Mantis Shrimp Cavitation-Punch Audit', '',
  `At 2 m depth cavitation begins at **${cavOnsetSpeedMs(2).toFixed(1)} m/s**. A **23 m/s** mantis strike pulls **${bernoulliDropKpa(23).toFixed(0)} kPa** (${cavitationIndex(23, 2).toFixed(2)}× threshold).`, '',
  '## What This Calculation Cannot Say',
  '- Real cavitation onset shifts with dissolved gases and surface roughness.', ''
].join('\n'));
console.log('Wrote mantis shrimp results');
