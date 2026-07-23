#!/usr/bin/env node

import fs from 'node:fs';
import {
  readDesignSystem,
  validateDesignContract,
  validateSemanticBrief
} from './design-system.mjs';

function arg(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const briefPath = arg('--brief');
const contractPath = arg('--contract');
if (!briefPath || !contractPath) {
  console.error('Usage: validate-design-contract.mjs --brief semantic-brief.json --contract design-contract.json');
  process.exit(2);
}

try {
  const system = readDesignSystem();
  const brief = JSON.parse(fs.readFileSync(briefPath, 'utf8'));
  const contract = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
  validateSemanticBrief(brief, system);
  validateDesignContract(contract, brief, system);
  console.log(`ok: contract covers ${contract.integrity.coveredRefs.length} required references with ${contract.regions.length} regions`);
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
