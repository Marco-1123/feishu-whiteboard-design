import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const skillDir = path.resolve(here, '..');

export function readDesignSystem() {
  const read = (file) => JSON.parse(fs.readFileSync(path.join(skillDir, 'assets', file), 'utf8'));
  return {
    foundations: read('foundations.json'),
    semiFoundation: read('semi-foundation.json'),
    components: read('components.json'),
    catalog: read('styles.json'),
    archetypes: read('composition-archetypes.json'),
    rubric: read('evaluation-rubric.json')
  };
}

export function selectStyle(intent, catalog) {
  if (intent.style && intent.style !== 'auto') {
    const style = catalog.styles[intent.style];
    if (!style) throw new Error(`Unknown style: ${intent.style}. Choose auto or one of: ${Object.keys(catalog.styles).join(', ')}`);
    return { id: intent.style, style, confidence: 'explicit', reasons: ['explicit user or agent choice'] };
  }

  const signals = [intent.job, intent.audience, intent.tone, ...(intent.signals ?? [])]
    .filter(Boolean)
    .map((value) => String(value).toLowerCase());
  const haystack = signals.join(' ');
  const scored = Object.entries(catalog.styles).map(([id, style]) => {
    let score = 0;
    const reasons = [];
    if (intent.job && style.selection.jobs.includes(intent.job)) { score += 6; reasons.push(`job:${intent.job}`); }
    if (intent.audience && style.selection.audiences.includes(intent.audience)) { score += 3; reasons.push(`audience:${intent.audience}`); }
    if (intent.tone && style.selection.tones.includes(intent.tone)) { score += 4; reasons.push(`tone:${intent.tone}`); }
    for (const keyword of style.selection.keywords) {
      if (haystack.includes(keyword.toLowerCase())) { score += 2; reasons.push(`signal:${keyword}`); }
    }
    return { id, style, score, reasons };
  }).sort((a, b) => b.score - a.score || a.style.selection.fallbackRank - b.style.selection.fallbackRank);

  const top = scored[0];
  const margin = top.score - (scored[1]?.score ?? 0);
  if (top.score === 0) {
    const style = catalog.styles['semi-enterprise'];
    return { id: 'semi-enterprise', style, confidence: 'low', reasons: ['Semi enterprise work-report default'] };
  }
  const confidence = top.score >= 8 && margin >= 3 ? 'high' : top.score >= 5 ? 'medium' : 'low';
  return { id: top.id, style: top.style, confidence, reasons: top.reasons };
}

function inventoryEntries(brief) {
  const items = [];
  for (const kind of ['claims', 'metrics', 'evidence', 'risks', 'actions', 'groups']) {
    for (const item of brief.inventory?.[kind] ?? []) items.push({ ...item, kind });
  }
  return items;
}

function importanceRank(value) {
  return { critical: 0, high: 1, medium: 2, supporting: 3 }[value] ?? 4;
}

function requiredReferenceIds(brief) {
  if (brief.integrity?.requiredRefs?.length) return [...new Set(brief.integrity.requiredRefs)];
  return inventoryEntries(brief)
    .filter((item) => importanceRank(item.importance) <= 2)
    .map((item) => item.id);
}

export function validateSemanticBrief(brief) {
  if (!brief || brief.version !== '1.0') throw new Error('Semantic brief version must be 1.0');
  if (!brief.communication?.job || !brief.communication?.audience || !brief.communication?.purpose) {
    throw new Error('Semantic brief requires communication.job, audience and purpose');
  }
  if (brief.communication.density && !['airy', 'balanced', 'compact'].includes(brief.communication.density)) {
    throw new Error(`Invalid density: ${brief.communication.density}`);
  }
  for (const key of ['claims', 'metrics', 'evidence', 'risks', 'actions', 'groups']) {
    if (!Array.isArray(brief.inventory?.[key])) throw new Error(`Semantic brief inventory.${key} must be an array`);
  }
  if (!Array.isArray(brief.relationships)) throw new Error('Semantic brief relationships must be an array');

  const entries = inventoryEntries(brief);
  if (entries.length === 0) throw new Error('Semantic brief cannot be empty');
  const ids = new Set();
  for (const item of entries) {
    if (!item.id || !/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(item.id)) throw new Error(`Invalid semantic id: ${item.id}`);
    if (ids.has(item.id)) throw new Error(`Duplicate semantic id: ${item.id}`);
    ids.add(item.id);
    if (!['critical', 'high', 'medium', 'supporting'].includes(item.importance)) {
      throw new Error(`${item.id}: invalid importance ${item.importance}`);
    }
  }
  for (const group of brief.inventory.groups) {
    if (!Array.isArray(group.memberRefs) || group.memberRefs.length === 0) throw new Error(`${group.id}: group requires memberRefs`);
    for (const ref of group.memberRefs) {
      if (!ids.has(ref)) throw new Error(`${group.id}: unknown member reference ${ref}`);
    }
  }
  for (const edge of brief.relationships) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) throw new Error(`Relationship uses unknown references: ${edge.from} -> ${edge.to}`);
  }
  for (const ref of brief.integrity?.requiredRefs ?? []) {
    if (!ids.has(ref)) throw new Error(`Integrity list uses unknown reference: ${ref}`);
  }
}

function selectArchetype(brief, archetypeCatalog) {
  const relationships = brief.relationships.map((edge) => edge.type);
  const scored = Object.entries(archetypeCatalog.archetypes).map(([id, archetype]) => {
    let score = archetype.jobs.includes(brief.communication.job) ? 8 : 0;
    const reasons = [];
    if (score) reasons.push(`job:${brief.communication.job}`);
    for (const type of archetype.relationshipBias) {
      const count = relationships.filter((value) => value === type).length;
      if (count) {
        score += Math.min(count, 3) * 2;
        reasons.push(`relationship:${type}`);
      }
    }
    return { id, archetype, score, reasons };
  }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  if (scored[0].score === 0) {
    return {
      id: 'editorial-dashboard',
      archetype: archetypeCatalog.archetypes['editorial-dashboard'],
      reasons: ['safe semantic overview fallback']
    };
  }
  return scored[0];
}

function chooseRelationshipComponent(brief, archetypeId) {
  const types = new Set(brief.relationships.map((edge) => edge.type));
  if (archetypeId === 'decision-comparison' || types.has('contrasts')) return 'comparison-matrix';
  if (archetypeId === 'system-map' || types.has('contains')) return 'capability-map';
  if (types.has('sequence') || types.has('progresses-to')) {
    return archetypeId === 'stage-review' ? 'roadmap' : 'process-chain';
  }
  if (types.has('depends-on')) return 'process-chain';
  return 'evidence-table';
}

function region(id, role, component, refs, span, emphasis, readingOrder, contentPolicy, options = {}) {
  return {
    id,
    role,
    component,
    sourceRefs: [...new Set(refs)],
    span,
    emphasis,
    readingOrder,
    contentPolicy,
    minHeight: options.minHeight ?? 96,
    maxLines: options.maxLines ?? 6,
    adjacentTo: options.adjacentTo ?? []
  };
}

export function compileDesignContract(brief, system) {
  const { foundations, semiFoundation, components, catalog, archetypes } = system;
  validateSemanticBrief(brief);

  const intent = {
    style: brief.communication.preferredStyle ?? 'auto',
    job: brief.communication.job,
    audience: brief.communication.audience,
    tone: brief.communication.tone ?? 'formal',
    density: brief.communication.density ?? 'balanced',
    signals: [
      brief.communication.purpose,
      ...brief.inventory.groups.map((group) => group.title)
    ]
  };
  const styleSelection = selectStyle(intent, catalog);
  const archetypeSelection = selectArchetype(brief, archetypes);
  const entries = inventoryEntries(brief).sort((a, b) => importanceRank(a.importance) - importanceRank(b.importance));
  const byKind = Object.fromEntries(
    ['claims', 'metrics', 'evidence', 'risks', 'actions', 'groups']
      .map((kind) => [kind, entries.filter((item) => item.kind === kind)])
  );
  const requiredRefs = requiredReferenceIds(brief);
  const required = new Set(requiredRefs);
  const anchor = byKind.claims.find((item) => required.has(item.id)) ?? entries.find((item) => required.has(item.id)) ?? entries[0];
  const regions = [];
  let order = 1;

  regions.push(region(
    'anchor',
    'communication anchor',
    anchor.kind === 'metrics' ? 'metric-card' : 'statement-block',
    [anchor.id],
    'full',
    'anchor',
    order++,
    anchor.kind === 'metrics' ? 'numeric' : 'verbatim',
    { minHeight: 112, maxLines: 4 }
  ));

  const metricRefs = byKind.metrics.filter((item) => item.id !== anchor.id).map((item) => item.id);
  if (metricRefs.length) {
    const hasSeries = byKind.metrics.some((item) => item.series?.length >= 2);
    const hasDenominator = byKind.metrics.some((item) => Number.isFinite(item.denominator));
    regions.push(region(
      'metrics',
      hasSeries ? 'measured change' : hasDenominator ? 'progress and targets' : 'key measures',
      hasSeries ? 'trend-chart' : hasDenominator ? 'progress-group' : 'metric-card',
      metricRefs,
      metricRefs.length <= 3 ? 'wide' : 'full',
      'primary',
      order++,
      'numeric',
      { minHeight: 132, maxLines: 3, adjacentTo: ['anchor'] }
    ));
  }

  const claimAndGroupRefs = [...byKind.claims, ...byKind.groups]
    .filter((item) => item.id !== anchor.id)
    .map((item) => item.id);
  if (claimAndGroupRefs.length) {
    const component = chooseRelationshipComponent(brief, archetypeSelection.id);
    regions.push(region(
      'structure',
      archetypeSelection.id === 'system-map' ? 'capability topology' : 'main argument structure',
      component,
      claimAndGroupRefs,
      metricRefs.length ? 'wide' : 'full',
      'primary',
      order++,
      'relational',
      { minHeight: 176, maxLines: 5, adjacentTo: metricRefs.length ? ['metrics'] : ['anchor'] }
    ));
  }

  if (byKind.evidence.length) {
    regions.push(region(
      'evidence',
      'supporting evidence',
      'evidence-table',
      byKind.evidence.map((item) => item.id),
      byKind.evidence.length <= 3 ? 'half' : 'wide',
      'secondary',
      order++,
      'structured',
      { minHeight: 128, maxLines: 5, adjacentTo: ['structure'] }
    ));
  }

  if (byKind.risks.length) {
    regions.push(region(
      'risks',
      'risks and constraints',
      'risk-register',
      byKind.risks.map((item) => item.id),
      byKind.risks.length <= 3 ? 'half' : 'wide',
      'secondary',
      order++,
      'structured',
      { minHeight: 128, maxLines: 5, adjacentTo: byKind.evidence.length ? ['evidence'] : ['structure'] }
    ));
  }

  if (byKind.actions.length) {
    regions.push(region(
      'actions',
      'commitments and next moves',
      'action-plan',
      byKind.actions.map((item) => item.id),
      byKind.actions.length <= 4 ? 'wide' : 'full',
      'secondary',
      order++,
      'structured',
      { minHeight: 120, maxLines: 4, adjacentTo: ['risks', 'structure'] }
    ));
  }

  const coveredRefs = [...new Set(regions.flatMap((item) => item.sourceRefs))];
  const uncoveredRefs = requiredRefs.filter((ref) => !coveredRefs.includes(ref));
  const allowed = [...new Set(regions.map((item) => item.component))];
  const hasSeries = byKind.metrics.some((item) => item.series?.length >= 2);
  const hasDenominator = byKind.metrics.some((item) => Number.isFinite(item.denominator));
  const dataEncodings = [
    byKind.metrics.length ? 'direct numeric labels with units and context' : null,
    hasSeries ? 'position and line for ordered observations' : null,
    hasDenominator ? 'length for progress against a real denominator' : null,
    byKind.risks.length ? 'semantic risk color paired with explicit status text' : null
  ].filter(Boolean);

  const targetRatio = intent.density === 'compact' ? 1.6 : 1.78;
  const contract = {
    version: '1.0',
    foundation: {
      id: semiFoundation.id,
      source: `${semiFoundation.source.system} ${semiFoundation.source.packageVersion}`,
      spacingScale: semiFoundation.spacing.whiteboardScale,
      typeScale: semiFoundation.typography.sourceScale,
      radiusScale: semiFoundation.radius.sourceScale,
      dataPalette: semiFoundation.dataPalette.categorical,
      rules: [
        ...semiFoundation.principles,
        ...semiFoundation.dataPalette.rules
      ]
    },
    style: {
      id: styleSelection.id,
      name: styleSelection.style.name,
      confidence: styleSelection.confidence,
      reasons: styleSelection.reasons,
      semanticColors: styleSelection.style.palette
    },
    page: {
      archetype: archetypeSelection.id,
      aspectRatio: { target: targetRatio, minimum: 1.35, maximum: 2.1 },
      density: intent.density,
      grid: styleSelection.style.composition.grid,
      balance: archetypeSelection.archetype.balance,
      majorRegionCount: regions.length
    },
    hierarchy: {
      anchorRef: anchor.id,
      primaryRefs: entries.filter((item) => item.importance === 'critical' || item.importance === 'high').map((item) => item.id),
      secondaryRefs: entries.filter((item) => item.importance === 'medium').map((item) => item.id),
      supportingRefs: entries.filter((item) => item.importance === 'supporting').map((item) => item.id)
    },
    regions,
    componentRules: {
      allowed,
      forbidden: Object.keys(components.components).filter((id) => !allowed.includes(id)),
      dataEncodings
    },
    integrity: {
      requiredRefs,
      coveredRefs,
      uncoveredRefs,
      policy: 'Preserve every required reference. Recompose, nest or widen before omitting information. Supporting references may be compacted but never fabricated.'
    },
    qualityGates: [
      'All critical, high and medium source references are covered',
      'Canvas aspect ratio stays between 1.35 and 2.10',
      'No text overflow, clipping, rule collision or unintended overlap',
      'No accidental empty structural hole or narrow closing strip',
      'Peer elements share baselines, spacing and color semantics',
      'Metrics retain label, value, unit and context',
      'Visual grammar matches the declared semantic relationship',
      `Body text remains at least ${foundations.medium.minimumReadableBodyPx}px`,
      'Live Feishu image is queried and visually inspected after writing'
    ],
    connectionPolicy: {
      statusChecksPerTask: 1,
      automaticLoginRetries: 0,
      writeRetries: 1,
      reuseIdempotencyToken: true
    }
  };
  return contract;
}

export function validateDesignContract(contract, brief, system) {
  if (!contract || contract.version !== '1.0') throw new Error('Design contract version must be 1.0');
  if (!system.catalog.styles[contract.style?.id]) throw new Error(`Unknown contract style: ${contract.style?.id}`);
  if (contract.foundation?.id !== system.semiFoundation.id) throw new Error('Design contract is missing the Semi foundation');
  if (!system.archetypes.archetypes[contract.page?.archetype]) throw new Error(`Unknown page archetype: ${contract.page?.archetype}`);
  if (!Array.isArray(contract.regions) || contract.regions.length < 2 || contract.regions.length > 8) {
    throw new Error('Design contract must contain 2-8 major regions');
  }
  if (contract.page.aspectRatio.minimum < 1.1 || contract.page.aspectRatio.maximum > 2.4) {
    throw new Error('Design contract aspect ratio is unsafe');
  }
  const knownRefs = new Set(inventoryEntries(brief).map((item) => item.id));
  const regionIds = new Set();
  for (const item of contract.regions) {
    if (regionIds.has(item.id)) throw new Error(`Duplicate region id: ${item.id}`);
    regionIds.add(item.id);
    if (!system.components.components[item.component]) throw new Error(`${item.id}: unknown component ${item.component}`);
    if (!item.sourceRefs?.length) throw new Error(`${item.id}: empty regions are forbidden`);
    for (const ref of item.sourceRefs) {
      if (!knownRefs.has(ref)) throw new Error(`${item.id}: unknown source reference ${ref}`);
    }
  }
  const covered = new Set(contract.regions.flatMap((item) => item.sourceRefs));
  const missing = contract.integrity.requiredRefs.filter((ref) => !covered.has(ref));
  if (missing.length || contract.integrity.uncoveredRefs.length) {
    throw new Error(`Design contract drops required references: ${[...new Set([...missing, ...contract.integrity.uncoveredRefs])].join(', ')}`);
  }
  if (contract.connectionPolicy.statusChecksPerTask !== 1 || contract.connectionPolicy.automaticLoginRetries !== 0) {
    throw new Error('Connection policy must use one status check and zero automatic login retries');
  }
}
