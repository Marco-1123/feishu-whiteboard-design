import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  compileDesignContract,
  readDesignSystem,
  selectStyle,
  validateDesignContract,
  validateSemanticBrief
} from '../skills/feishu-whiteboard-design/scripts/design-system.mjs';

const root = path.resolve(import.meta.dirname, '..');
const skill = path.join(root, 'skills', 'feishu-whiteboard-design');
const catalog = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'styles.json'), 'utf8'));
const components = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'components.json'), 'utf8'));
const foundations = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'foundations.json'), 'utf8'));
const semiFoundation = JSON.parse(fs.readFileSync(path.join(skill, 'assets', 'semi-foundation.json'), 'utf8'));
const system = readDesignSystem();
const complexBrief = JSON.parse(fs.readFileSync(path.join(root, 'examples', 'contracts', 'complex-stage-review.json'), 'utf8'));

test('skill keeps visual design and content production separate', () => {
  const text = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8');
  assert.match(text, /Do not generate SVG, DSL, Mermaid, OpenAPI nodes or coordinates/);
  assert.match(text, /Native `lark-whiteboard` owns topology, coordinates/);
  assert.match(text, /The JSON contract is authoritative/);
  assert.match(text, /Do not ask the user to choose a/);
});

test('catalog contains nine complete design systems', () => {
  assert.equal(Object.keys(catalog.styles).length, 9);
  for (const style of Object.values(catalog.styles)) {
    assert.ok(style.dna.promise && style.dna.hierarchy && style.dna.rhythm);
    assert.ok(Object.keys(style.palette).length >= foundations.semanticColorRoles.length);
    assert.ok(Object.keys(style.components).length >= 5);
    assert.ok(style.dataViz.categorical.length >= 6);
    assert.ok(style.dataViz.sequential.length >= 5);
    assert.ok(style.composition.preferredArchetypes.length >= 4);
  }
});

test('Semi Design foundation provides stable whiteboard and data tokens', () => {
  assert.equal(semiFoundation.id, 'semi-design-whiteboard-adaptation');
  assert.equal(semiFoundation.source.system, 'Semi Design');
  assert.ok(semiFoundation.spacing.whiteboardScale.length >= 8);
  assert.ok(semiFoundation.typography.whiteboardMinimumBody >= 16);
  assert.ok(semiFoundation.dataPalette.categorical.length >= 8);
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
    [{ style: 'auto', job: 'stage-review', audience: 'management', tone: 'formal' }, 'semi-enterprise'],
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

test('low-confidence input falls back to Semi Enterprise', () => {
  const selection = selectStyle({ style: 'auto', signals: ['unclassified'] }, catalog);
  assert.equal(selection.id, 'semi-enterprise');
  assert.equal(selection.confidence, 'low');
});

test('every system compiles through the single authoritative production path', () => {
  for (const style of Object.keys(catalog.styles)) {
    const brief = structuredClone(complexBrief);
    brief.communication.preferredStyle = style;
    const contract = compileDesignContract(brief, system);
    validateDesignContract(contract, brief, system);
    assert.equal(contract.style.id, style);
    assert.equal(contract.foundation.id, 'semi-design-whiteboard-adaptation');
    assert.equal(contract.style.confidence, 'explicit');
    assert.equal(contract.integrity.uncoveredRefs.length, 0);
    assert.ok(contract.qualityGates.some((gate) => /Live Feishu image/.test(gate)));
  }
});

test('unknown styles and invalid density fail before production', () => {
  const unknown = structuredClone(complexBrief);
  unknown.communication.preferredStyle = 'invented-style';
  assert.throws(() => compileDesignContract(unknown, system), /Unknown style/);

  const invalidDensity = structuredClone(complexBrief);
  invalidDensity.communication.density = 'tiny';
  assert.throws(() => compileDesignContract(invalidDensity, system), /Invalid density/);
});

test('semantic brief preserves required source references in the design contract', () => {
  validateSemanticBrief(complexBrief, system);
  const contract = compileDesignContract(complexBrief, system);
  validateDesignContract(contract, complexBrief, system);
  assert.equal(contract.page.archetype, 'stage-review');
  assert.equal(contract.integrity.uncoveredRefs.length, 0);
  assert.ok(contract.integrity.requiredRefs.length >= 10);
  assert.deepEqual(
    [...contract.integrity.coveredRefs].sort(),
    [...new Set(contract.regions.flatMap((region) => region.sourceRefs))].sort()
  );
  assert.ok(contract.page.aspectRatio.minimum >= 1.35);
  assert.ok(contract.page.aspectRatio.maximum <= 2.1);
});

test('semantic differences produce different composition and component plans', () => {
  const decision = structuredClone(complexBrief);
  decision.communication.job = 'executive-decision';
  decision.relationships = [
    { type: 'contrasts', from: 'claim_main', to: 'claim_driver' },
    { type: 'supports', from: 'evidence_coverage', to: 'claim_main' }
  ];
  const process = structuredClone(complexBrief);
  process.communication.job = 'workflow';
  process.relationships = [
    { type: 'sequence', from: 'claim_main', to: 'claim_driver' },
    { type: 'progresses-to', from: 'claim_driver', to: 'action_dictionary' }
  ];
  const decisionContract = compileDesignContract(decision, system);
  const processContract = compileDesignContract(process, system);
  assert.equal(decisionContract.page.archetype, 'decision-comparison');
  assert.equal(processContract.page.archetype, 'process-story');
  assert.ok(decisionContract.componentRules.allowed.includes('comparison-matrix'));
  assert.ok(processContract.componentRules.allowed.includes('process-chain'));
});

test('optional semantic modules disappear when the source does not contain them', () => {
  const brief = structuredClone(complexBrief);
  brief.inventory.risks = [];
  brief.inventory.actions = [];
  brief.relationships = brief.relationships.filter((edge) =>
    !['risk_metric', 'risk_permission', 'action_dictionary', 'action_scale'].includes(edge.from) &&
    !['risk_metric', 'risk_permission', 'action_dictionary', 'action_scale'].includes(edge.to)
  );
  const contract = compileDesignContract(brief, system);
  assert.ok(!contract.regions.some((region) => region.id === 'risks'));
  assert.ok(!contract.regions.some((region) => region.id === 'actions'));
  assert.ok(!contract.componentRules.allowed.includes('risk-register'));
  assert.ok(!contract.componentRules.allowed.includes('action-plan'));
});

test('invalid references fail before visual production', () => {
  const brief = structuredClone(complexBrief);
  brief.relationships.push({ type: 'supports', from: 'missing_ref', to: 'claim_main' });
  assert.throws(() => validateSemanticBrief(brief, system), /unknown references/);
});

test('connection contract forbids repeated login loops', () => {
  const contract = compileDesignContract(complexBrief, system);
  assert.equal(contract.connectionPolicy.statusChecksPerTask, 1);
  assert.equal(contract.connectionPolicy.automaticLoginRetries, 0);
  assert.equal(contract.connectionPolicy.writeRetries, 1);
  assert.equal(contract.connectionPolicy.reuseIdempotencyToken, true);
});
