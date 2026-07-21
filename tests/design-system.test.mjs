import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { recommendComponents, selectStyle } from '../skills/feishu-whiteboard-design/scripts/design-system.mjs';

const root = path.resolve(import.meta.dirname, '..');
const skill = path.join(root, 'skills', 'feishu-whiteboard-design');
const builder = path.join(skill, 'scripts', 'build-design-directive.mjs');
const catalog = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'styles.json'), 'utf8'));
const components = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'components.json'), 'utf8'));
const foundations = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'foundations.json'), 'utf8'));

function build(intent) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'feishu-design-'));
  const input = path.join(dir, 'intent.json');
  const output = path.join(dir, 'directive.md');
  fs.writeFileSync(input, JSON.stringify(intent));
  const result = spawnSync(process.execPath, [builder, '--input', input, '--output', output], { encoding: 'utf8' });
  return { result, output, directive: result.status === 0 ? fs.readFileSync(output, 'utf8') : '' };
}

test('skill keeps visual design and content production separate', () => {
  const text = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8');
  assert.match(text, /Never summarize, drop, merge, rank or rewrite evidence/);
  assert.match(text, /Never generate SVG, DSL, Mermaid, OpenAPI nodes or coordinates/);
  assert.match(text, /Native `lark-whiteboard` owns information architecture/);
  assert.match(text, /design system is a coherent set of choices, not a page mold/);
});

test('catalog contains eight complete design systems', () => {
  assert.equal(Object.keys(catalog.styles).length, 8);
  for (const style of Object.values(catalog.styles)) {
    assert.ok(style.dna.promise && style.dna.hierarchy && style.dna.rhythm);
    assert.ok(Object.keys(style.palette).length >= foundations.semanticColorRoles.length);
    assert.ok(Object.keys(style.components).length >= 5);
    assert.ok(style.dataViz.categorical.length >= 6);
    assert.ok(style.dataViz.sequential.length >= 5);
    assert.ok(style.composition.preferredArchetypes.length >= 4);
  }
});

test('component grammar covers data, topology, evidence and action', () => {
  const ids = Object.keys(components.components);
  for (const id of ['metric-card', 'trend-chart', 'variance-bridge', 'process-chain', 'swimlane', 'comparison-matrix', 'evidence-table', 'action-plan']) {
    assert.ok(ids.includes(id), `missing ${id}`);
    assert.ok(components.components[id].avoid.length >= 2);
  }
});

test('automatic selection maps distinct jobs to distinct systems', () => {
  const cases = [
    [{ style: 'auto', job: 'stage-review', audience: 'management', tone: 'formal' }, 'feishu-blue'],
    [{ style: 'auto', job: 'executive-decision', audience: 'executive', tone: 'premium' }, 'apple-studio'],
    [{ style: 'auto', job: 'technical-system', audience: 'technical', tone: 'technical' }, 'linear-command'],
    [{ style: 'auto', job: 'research-analysis', audience: 'research', tone: 'editorial' }, 'editorial-data'],
    [{ style: 'auto', job: 'operations-governance', audience: 'operations', tone: 'operational' }, 'jade-operations'],
    [{ style: 'auto', job: 'innovation-vision', audience: 'management', tone: 'energetic' }, 'cobalt-signal'],
    [{ style: 'auto', job: 'board-update', audience: 'executive', tone: 'dark' }, 'graphite-boardroom'],
    [{ style: 'auto', job: 'culture-story', audience: 'team', tone: 'expressive' }, 'signal-coral']
  ];
  for (const [intent, expected] of cases) assert.equal(selectStyle(intent, catalog).id, expected);
});

test('low-confidence input falls back to Feishu Blue', () => {
  const selection = selectStyle({ style: 'auto', signals: ['unclassified'] }, catalog);
  assert.equal(selection.id, 'feishu-blue');
  assert.equal(selection.confidence, 'low');
});

test('every system expands to a complete production directive', () => {
  for (const style of Object.keys(catalog.styles)) {
    const { result, directive } = build({ style, job: 'general-report', density: 'balanced', composition: 'auto' });
    assert.equal(result.status, 0, result.stderr);
    for (const heading of ['Design DNA', 'Color system', 'Typography and spacing', 'Geometry and component language', 'Composition behavior', 'Feishu production and quality gate']) {
      assert.match(directive, new RegExp(heading));
    }
    assert.match(directive, /Preserve important information/);
    assert.match(directive, /query the live board back/);
  }
});

test('component recommendations are semantic candidates, not mandatory modules', () => {
  const style = catalog.styles['editorial-data'];
  const recommended = recommendComponents({ job: 'research-analysis' }, style, components);
  assert.deepEqual(recommended.map((item) => item.id), ['statement-block', 'trend-chart', 'evidence-table', 'comparison-matrix']);
  const { directive } = build({ style: 'editorial-data', job: 'research-analysis' });
  assert.match(directive, /Candidate components \(not mandatory modules\)/);
  assert.match(directive, /Use only when the source contains the required semantic structure/);
});

test('unknown styles and invalid density fail instead of drifting', () => {
  let built = build({ style: 'invented-style' });
  assert.notEqual(built.result.status, 0);
  assert.match(built.result.stderr, /Unknown style/);
  built = build({ style: 'auto', density: 'tiny' });
  assert.notEqual(built.result.status, 0);
  assert.match(built.result.stderr, /Invalid density/);
});
