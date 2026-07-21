#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(here, '..');
const data = JSON.parse(fs.readFileSync(path.join(skillDir, 'assets', 'styles.json'), 'utf8'));
const required = ['canvas', 'surface', 'surfaceAlt', 'ink', 'muted', 'line', 'primary', 'secondary', 'positive', 'warning'];

function rgb(hex) {
  if (!/^#[0-9A-F]{6}$/i.test(hex)) throw new Error(`Invalid color: ${hex}`);
  return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
}

function luminance(hex) {
  return rgb(hex).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const names = Object.keys(data.styles);
if (names.length !== 6) throw new Error(`Expected 6 curated styles, found ${names.length}`);
for (const [slug, style] of Object.entries(data.styles)) {
  for (const key of required) if (!style.palette[key]) throw new Error(`${slug}: missing ${key}`);
  for (const value of Object.values(style.palette)) rgb(value);
  if (contrast(style.palette.ink, style.palette.surface) < 7) throw new Error(`${slug}: weak primary text contrast`);
  if (contrast(style.palette.muted, style.palette.surface) < 4.5) throw new Error(`${slug}: weak secondary text contrast`);
  if (!style.geometry || style.motifs.length < 3 || !style.dataRule) throw new Error(`${slug}: incomplete design language`);
}
console.log(`ok: ${names.length} style systems have complete tokens and accessible text contrast`);

