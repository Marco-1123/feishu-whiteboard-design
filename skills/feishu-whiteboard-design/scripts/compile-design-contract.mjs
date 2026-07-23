#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import {
  compileDesignContract,
  readDesignSystem,
  validateDesignContract,
  validateSemanticBrief
} from './design-system.mjs';

function arg(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const inputPath = arg('--input');
const outputPath = arg('--output');
const markdownPath = arg('--markdown');
if (!inputPath || !outputPath) {
  console.error('Usage: compile-design-contract.mjs --input semantic-brief.json --output design-contract.json [--markdown design-contract.md]');
  process.exit(2);
}

try {
  const system = readDesignSystem();
  const brief = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  validateSemanticBrief(brief, system);
  const contract = compileDesignContract(brief, system);
  validateDesignContract(contract, brief, system);

  fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(contract, null, 2)}\n`, 'utf8');

  if (markdownPath) {
    const regions = contract.regions
      .map((region) => `- ${region.readingOrder}. **${region.role}**: ${region.component}, ${region.span}, ${region.emphasis}; source refs: ${region.sourceRefs.join(', ')}`)
      .join('\n');
    const text = `# Feishu Whiteboard Production Contract\n\n` +
      `The JSON contract is authoritative. This summary is for human inspection only.\n\n` +
      `## Direction\n\n` +
      `- Style: ${contract.style.name} (${contract.style.id}, ${contract.style.confidence})\n` +
      `- Archetype: ${contract.page.archetype}\n` +
      `- Canvas: target ${contract.page.aspectRatio.target}:1, allowed ${contract.page.aspectRatio.minimum}-${contract.page.aspectRatio.maximum}:1\n` +
      `- Balance: ${contract.page.balance}\n\n` +
      `## Region plan\n\n${regions}\n\n` +
      `## Integrity\n\n` +
      `- Required refs: ${contract.integrity.requiredRefs.join(', ') || 'none'}\n` +
      `- Uncovered refs: ${contract.integrity.uncoveredRefs.join(', ') || 'none'}\n` +
      `- Policy: ${contract.integrity.policy}\n\n` +
      `## Production gates\n\n${contract.qualityGates.map((gate) => `- ${gate}`).join('\n')}\n`;
    fs.mkdirSync(path.dirname(path.resolve(markdownPath)), { recursive: true });
    fs.writeFileSync(markdownPath, text, 'utf8');
  }

  console.log(`ok: ${contract.style.id} / ${contract.page.archetype} / ${contract.regions.length} regions -> ${outputPath}`);
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
