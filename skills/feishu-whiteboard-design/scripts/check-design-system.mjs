#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { readDesignSystem, skillDir } from './design-system.mjs';
import { SKILL_VERSION } from './native-handoff.mjs';

function rgb(hex) {
  if (!/^#[0-9A-F]{6}$/i.test(hex)) throw new Error(`Invalid color: ${hex}`);
  return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
}

function luminance(hex) {
  return rgb(hex).map((value) => value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
}

function contrast(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const { foundations, semiFoundation, components, catalog, archetypes, rubric } = readDesignSystem();
const skillText = fs.readFileSync(path.join(skillDir, 'SKILL.md'), 'utf8');
if (!skillText.includes(`version: "${SKILL_VERSION}"`)) throw new Error('Skill and native handoff versions differ');
for (const script of ['native-handoff.mjs', 'prepare-native-production.mjs', 'verify-native-handoff.mjs']) {
  if (!fs.existsSync(path.join(skillDir, 'scripts', script))) throw new Error(`Missing production handoff script: ${script}`);
}
const styleEntries = Object.entries(catalog.styles);
if (styleEntries.length !== 9) throw new Error(`Expected 9 design systems, found ${styleEntries.length}`);
if (Object.keys(components.components).length < 14) throw new Error('Component grammar is incomplete');
if (foundations.typography.roles.body.size < foundations.medium.minimumReadableBodyPx) throw new Error('Body type violates medium minimum');
if (Object.keys(archetypes.archetypes).length !== 6) throw new Error('Composition archetype system is incomplete');
if (rubric.dimensions.reduce((sum, item) => sum + item.weight, 0) !== 100) throw new Error('Evaluation rubric weights must total 100');
if (rubric.passingScore < 80) throw new Error('Evaluation threshold is too weak');
if (semiFoundation.typography.whiteboardMinimumBody < foundations.medium.minimumReadableBodyPx) {
  throw new Error('Semi whiteboard adaptation weakens the medium readability floor');
}
if (semiFoundation.dataPalette.categorical.length < 8) throw new Error('Semi data palette is incomplete');

for (const [id, style] of styleEntries) {
  for (const role of foundations.semanticColorRoles) {
    if (!style.palette[role]) throw new Error(`${id}: missing semantic color ${role}`);
    rgb(style.palette[role]);
  }
  if (contrast(style.palette.ink, style.palette.surface) < foundations.accessibility.minimumBodyContrast) {
    throw new Error(`${id}: weak primary text contrast`);
  }
  if (contrast(style.palette.inkSecondary, style.palette.surface) < foundations.accessibility.minimumBodyContrast) {
    throw new Error(`${id}: weak secondary text contrast`);
  }
  if (contrast(style.palette.brand, style.palette.canvas) < foundations.accessibility.minimumStructuralContrast) {
    throw new Error(`${id}: brand structure is not distinguishable from canvas`);
  }
  if (style.dataViz.categorical.length < 6 || style.dataViz.sequential.length < 5) {
    throw new Error(`${id}: incomplete data visualization palette`);
  }
  for (const value of [...style.dataViz.categorical, ...style.dataViz.sequential]) rgb(value);
  if (style.dna.signature.length < 4 || Object.keys(style.components).length < 5 || style.avoid.length < 4) {
    throw new Error(`${id}: incomplete style language`);
  }
  if (!style.composition.pageRhythm || !style.typography.scaleMultiplier || !style.geometry.radius) {
    throw new Error(`${id}: missing composition, typography or geometry system`);
  }
}

console.log(`ok: ${styleEntries.length} style systems, ${Object.keys(archetypes.archetypes).length} composition archetypes, ${Object.keys(components.components).length} components, 100-point quality rubric`);
