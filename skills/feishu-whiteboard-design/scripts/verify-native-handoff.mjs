#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import {
  activationReceiptLines,
  readAndVerifyHandoff
} from './native-handoff.mjs';

function arg(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const handoffPath = arg('--handoff');
const receiptPath = arg('--receipt');
if (!handoffPath) {
  console.error('Usage: verify-native-handoff.mjs --handoff native-handoff.json [--receipt activation-receipt.txt]');
  process.exit(2);
}

try {
  const handoff = readAndVerifyHandoff(handoffPath);
  const lines = activationReceiptLines(handoff);
  if (receiptPath) {
    fs.mkdirSync(path.dirname(path.resolve(receiptPath)), { recursive: true });
    fs.writeFileSync(receiptPath, `${lines.join('\n')}\n`, 'utf8');
  }
  console.log(lines.join('\n'));
} catch (error) {
  console.error(`DESIGN_HANDOFF=blocked\n${error.message}`);
  process.exit(2);
}
