import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const skill = path.join(root, 'skills', 'feishu-whiteboard-design');
const builder = path.join(skill, 'scripts', 'build-design-directive.mjs');

test('skill keeps design and content ownership separate', () => {
  const text = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8');
  assert.match(text, /Never summarize, drop, merge, rank or rewrite evidence/);
  assert.match(text, /Never generate SVG, DSL, Mermaid, OpenAPI nodes or coordinates/);
  assert.match(text, /Use `lark-whiteboard` for production/);
});

test('every style expands into a production directive', () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'styles.json'), 'utf8'));
  for (const style of Object.keys(catalog.styles)) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'feishu-design-'));
    const input = path.join(dir, 'intent.json');
    const output = path.join(dir, 'directive.md');
    fs.writeFileSync(input, JSON.stringify({ style, density: 'balanced', composition: 'auto' }));
    const result = spawnSync(process.execPath, [builder, '--input', input, '--output', output], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const directive = fs.readFileSync(output, 'utf8');
    assert.match(directive, /controls visual language only/);
    assert.match(directive, /Preserve important information/);
    assert.match(directive, /query the live board back/);
  }
});

test('unknown styles fail instead of drifting', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'feishu-design-'));
  const input = path.join(dir, 'intent.json');
  fs.writeFileSync(input, JSON.stringify({ style: 'invented-style' }));
  const result = spawnSync(process.execPath, [builder, '--input', input, '--output', path.join(dir, 'out.md')], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unknown style/);
});

