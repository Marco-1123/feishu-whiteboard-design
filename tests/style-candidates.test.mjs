import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const candidates = JSON.parse(fs.readFileSync('explorations/v3-style-candidates/candidates.json', 'utf8')).candidates;
const linkage = fs.readFileSync('examples/linkage-v3/fluent-layered-linkage.svg', 'utf8');

test('experimental candidate systems stay isolated and complete', () => {
  assert.equal(Object.keys(candidates).length, 6);
  for (const candidate of Object.values(candidates)) {
    for (const role of ['canvas', 'surface', 'subtle', 'ink', 'muted', 'border', 'brand', 'accent', 'success', 'warning', 'danger']) {
      assert.match(candidate[role], /^#[0-9A-F]{6}$/i, `${candidate.name} missing ${role}`);
    }
    assert.ok(candidate.signature.length >= 4);
    assert.ok(candidate.grid);
  }
});

test('two-skill linkage specimen preserves the complex source coverage', () => {
  for (const phrase of [
    '3–4h → 30min',
    '30min → &lt;30s',
    '量级异常分析',
    '延时分析',
    'RR 调整',
    '任务池查询',
    '知识问答',
    '人工确认后才能对外流转',
    'Skill',
    'Wiki + AGENT.md',
    '统一指标字典',
    '双周知识复盘',
    '异常等级与审批',
    '3 个高价值专项',
    '权限边界需要持续验证'
  ]) assert.ok(linkage.includes(phrase), `linkage specimen lost: ${phrase}`);
});
