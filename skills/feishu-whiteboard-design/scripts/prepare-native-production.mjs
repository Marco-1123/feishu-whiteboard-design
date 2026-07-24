#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import {
  activationReceiptLines,
  buildNativeHandoff,
  jsonText,
  nativeHandoffMarkdown
} from './native-handoff.mjs';

function arg(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const sourcePath = arg('--source');
const briefPath = arg('--brief');
const outputDir = arg('--output-dir');
if (!sourcePath || !briefPath || !outputDir) {
  console.error('Usage: prepare-native-production.mjs --source source-material.md --brief semantic-brief.json --output-dir production');
  process.exit(2);
}

try {
  const sourceText = fs.readFileSync(sourcePath, 'utf8');
  const brief = JSON.parse(fs.readFileSync(briefPath, 'utf8'));
  const handoff = buildNativeHandoff({
    sourceText,
    sourceName: path.basename(sourcePath),
    brief
  });

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, 'design-contract.json'), jsonText(handoff.payload.designContract), 'utf8');
  fs.writeFileSync(path.join(outputDir, 'native-handoff.json'), jsonText(handoff), 'utf8');
  fs.writeFileSync(path.join(outputDir, 'native-handoff.md'), nativeHandoffMarkdown(handoff), 'utf8');
  fs.writeFileSync(path.join(outputDir, 'activation-receipt.txt'), `${activationReceiptLines(handoff).join('\n')}\n`, 'utf8');

  console.log(activationReceiptLines(handoff).join('\n'));
  console.log(`NATIVE_HANDOFF=${path.resolve(outputDir, 'native-handoff.json')}`);
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
