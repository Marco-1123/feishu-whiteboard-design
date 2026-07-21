#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const data = JSON.parse(fs.readFileSync(path.join(here, 'candidates.json'), 'utf8'));
const output = path.resolve(process.argv[2] || 'docs/v3-style-candidates.svg');
const candidates = Object.entries(data.candidates);
const width = 2160;
const height = 1580;
const margin = 72;
const gap = 32;
const cols = 3;
const panelW = (width - margin * 2 - gap * 2) / cols;
const panelH = 650;
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const wrap = (text, limit = 54) => {
  const words = String(text).split(/\s+/); const lines = []; let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length <= limit) line = next; else { if (line) lines.push(line); line = word; }
  }
  if (line) lines.push(line); return lines.slice(0, 3);
};
const textLines = (lines, x, y, size, color, weight = 400, lh = 1.35) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}">${lines.map((line, i) => `<tspan x="${x}" dy="${i ? size * lh : 0}">${esc(line)}</tspan>`).join('')}</text>`;

const out = [`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
  `<rect width="${width}" height="${height}" fill="#ECEFF3"/>`,
  `<text x="${margin}" y="72" font-size="42" font-weight="700" fill="#1F2329">V3 Advanced Design Candidates</text>`,
  `<text x="${margin}" y="110" font-size="19" fill="#646A73">Six experimental systems adapted for editable Feishu whiteboards · same information, different visual logic</text>`];

candidates.forEach(([id, s], i) => {
  const col = i % cols; const row = Math.floor(i / cols); const x = margin + col * (panelW + gap); const y = 152 + row * (panelH + gap);
  const r = s.radius;
  out.push(`<g transform="translate(${x} ${y})">`, `<rect width="${panelW}" height="${panelH}" rx="${r}" fill="${s.canvas}" stroke="${s.border}" stroke-width="2"/>`);
  if (id === 'material-expressive') out.push(`<circle cx="${panelW - 88}" cy="78" r="55" fill="${s.subtle}" stroke="${s.brand}"/>`);
  out.push(`<text x="30" y="42" font-size="13" font-weight="700" fill="${s.brand}">${esc(s.character.toUpperCase())}</text>`,
    `<text x="30" y="79" font-size="29" font-weight="700" fill="${s.ink}">${esc(s.name)}</text>`,
    textLines(wrap(s.promise, 58), 30, 112, 14, s.muted, 400, 1.3));

  out.push(`<rect x="30" y="178" width="${panelW - 60}" height="104" rx="${r}" fill="${s.surface}" stroke="${s.border}"/>`,
    `<rect x="30" y="178" width="8" height="104" rx="${Math.min(r, 4)}" fill="${s.brand}"/>`,
    `<text x="54" y="207" font-size="13" font-weight="700" fill="${s.brand}">CORE JUDGEMENT</text>`,
    `<text x="54" y="246" font-size="22" font-weight="700" fill="${s.ink}">Growth system is working; reuse is next.</text>`);

  const metricY = 302; const metricGap = 14; const metricW = (panelW - 60 - metricGap * 2) / 3;
  [['78%','coverage'],['42→9m','cycle'],['3','risks']].forEach(([value,label], m) => {
    const mx = 30 + m * (metricW + metricGap); const color = m === 2 ? s.warning : s.brand;
    out.push(`<rect x="${mx}" y="${metricY}" width="${metricW}" height="108" rx="${r}" fill="${s.surface}" stroke="${s.border}"/>`,
      `<text x="${mx + 16}" y="${metricY + 30}" font-size="12" fill="${s.muted}">${label}</text>`,
      `<text x="${mx + 16}" y="${metricY + 73}" font-size="32" font-weight="700" fill="${color}">${value}</text>`);
  });

  out.push(`<rect x="30" y="430" width="${(panelW - 74) * .58}" height="146" rx="${r}" fill="${s.surface}" stroke="${s.border}"/>`,
    `<text x="48" y="458" font-size="15" font-weight="700" fill="${s.ink}">Stage trajectory</text>`,
    `<line x1="50" y1="538" x2="${30 + (panelW - 74) * .58 - 18}" y2="538" stroke="${s.border}"/>`,
    `<polyline points="55,526 118,514 182,518 246,490 315,475" fill="none" stroke="${s.brand}" stroke-width="4"/>`);
  [55,118,182,246,315].forEach((cx, n) => out.push(`<circle cx="${cx}" cy="${[526,514,518,490,475][n]}" r="6" fill="${s.surface}" stroke="${s.brand}" stroke-width="3"/>`));

  const sideX = 44 + (panelW - 74) * .58; const sideW = panelW - sideX - 30;
  out.push(`<rect x="${sideX}" y="430" width="${sideW}" height="146" rx="${r}" fill="${s.subtle}" stroke="${s.border}"/>`,
    `<text x="${sideX + 16}" y="458" font-size="15" font-weight="700" fill="${s.ink}">Decision</text>`,
    `<text x="${sideX + 16}" y="491" font-size="13" fill="${s.muted}">Scale 3 workflows</text>`,
    `<text x="${sideX + 16}" y="518" font-size="13" fill="${s.muted}">Fix data contract</text>`,
    `<rect x="${sideX + 16}" y="538" width="${Math.max(76, sideW - 32)}" height="20" rx="${Math.min(r, 4)}" fill="${s.brand}"/>`);

  out.push(`<text x="30" y="612" font-size="12" fill="${s.muted}">${esc(s.grid)} · ${esc(s.density)}</text>`, `</g>`);
});

out.push('</svg>'); fs.mkdirSync(path.dirname(output), { recursive: true }); fs.writeFileSync(output, out.join('\n'));
console.log(`ok: ${candidates.length} candidates -> ${output}`);
