import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const skillDir = path.resolve(here, '..');

export function readDesignSystem() {
  const read = (file) => JSON.parse(fs.readFileSync(path.join(skillDir, 'assets', file), 'utf8'));
  return {
    foundations: read('foundations.json'),
    components: read('components.json'),
    catalog: read('styles.json')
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
    const style = catalog.styles['feishu-blue'];
    return { id: 'feishu-blue', style, confidence: 'low', reasons: ['safe work-report default'] };
  }
  const confidence = top.score >= 8 && margin >= 3 ? 'high' : top.score >= 5 ? 'medium' : 'low';
  return { id: top.id, style: top.style, confidence, reasons: top.reasons };
}

const jobComponents = {
  'general-report': ['statement-block', 'metric-card', 'status-board', 'action-plan'],
  'stage-review': ['statement-block', 'metric-card', 'trend-chart', 'variance-bridge', 'action-plan'],
  'project-plan': ['statement-block', 'roadmap', 'process-chain', 'risk-register'],
  'management-update': ['statement-block', 'metric-card', 'status-board', 'action-plan'],
  'executive-decision': ['statement-block', 'comparison-matrix', 'metric-card', 'risk-register'],
  'product-strategy': ['statement-block', 'comparison-matrix', 'roadmap', 'metric-card'],
  'recommendation': ['statement-block', 'comparison-matrix', 'risk-register'],
  'focused-comparison': ['comparison-matrix', 'metric-card', 'evidence-table'],
  'technical-system': ['capability-map', 'process-chain', 'status-board'],
  'workflow': ['process-chain', 'swimlane', 'status-board'],
  'agent-architecture': ['capability-map', 'process-chain', 'status-board'],
  'operating-model': ['capability-map', 'swimlane', 'status-board'],
  'research-analysis': ['statement-block', 'trend-chart', 'evidence-table', 'comparison-matrix'],
  'industry-report': ['statement-block', 'metric-card', 'trend-chart', 'evidence-table'],
  'evidence-review': ['statement-block', 'evidence-table', 'comparison-matrix'],
  'data-narrative': ['metric-card', 'trend-chart', 'variance-bridge', 'evidence-table'],
  'operations-governance': ['status-board', 'swimlane', 'capability-map', 'action-plan'],
  'service-flow': ['swimlane', 'process-chain', 'status-board'],
  'capability-map': ['capability-map', 'status-board', 'roadmap'],
  'people-organization': ['capability-map', 'swimlane', 'status-board'],
  'innovation-vision': ['statement-block', 'metric-card', 'roadmap', 'trend-chart'],
  'launch-story': ['statement-block', 'metric-card', 'roadmap', 'status-board'],
  'transformation': ['statement-block', 'variance-bridge', 'roadmap', 'action-plan'],
  'creative-strategy': ['statement-block', 'comparison-matrix', 'roadmap'],
  'portfolio-review': ['metric-card', 'comparison-matrix', 'risk-register', 'status-board'],
  'risk-review': ['metric-card', 'risk-register', 'comparison-matrix', 'action-plan'],
  'board-update': ['statement-block', 'metric-card', 'risk-register', 'action-plan'],
  'campaign-story': ['statement-block', 'metric-card', 'trend-chart', 'roadmap'],
  'culture-story': ['statement-block', 'capability-map', 'roadmap'],
  'creative-launch': ['statement-block', 'metric-card', 'roadmap'],
  'change-communication': ['statement-block', 'variance-bridge', 'roadmap', 'action-plan']
};

export function recommendComponents(intent, style, components) {
  const candidates = jobComponents[intent.job] ?? ['statement-block', 'metric-card', 'process-chain', 'comparison-matrix'];
  return candidates.filter((id) => components.components[id]).map((id) => ({
    id,
    spec: components.components[id],
    styleVariant: style.components[id] ?? 'inherit the style foundations and semantic roles'
  }));
}

export function validateIntent(intent, catalog) {
  const densities = new Set(['airy', 'balanced', 'compact']);
  if (intent.density && !densities.has(intent.density)) throw new Error(`Invalid density: ${intent.density}`);
  if (intent.signals && !Array.isArray(intent.signals)) throw new Error('signals must be an array');
  if (intent.style && intent.style !== 'auto' && !catalog.styles[intent.style]) {
    throw new Error(`Unknown style: ${intent.style}. Choose auto or one of: ${Object.keys(catalog.styles).join(', ')}`);
  }
}
