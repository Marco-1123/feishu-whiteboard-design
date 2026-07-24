import crypto from 'node:crypto';
import fs from 'node:fs';
import {
  compileDesignContract,
  readDesignSystem,
  validateDesignContract,
  validateSemanticBrief
} from './design-system.mjs';

export const HANDOFF_PROTOCOL = 'feishu-whiteboard-design/native-handoff@1';
export const SKILL_NAME = 'feishu-whiteboard-design';
export const SKILL_VERSION = '3.2.0';

export function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function jsonText(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function contractFingerprint(sourceHash, briefHash, contractHash) {
  return sha256(`${HANDOFF_PROTOCOL}\n${SKILL_VERSION}\n${sourceHash}\n${briefHash}\n${contractHash}`);
}

export function buildNativeHandoff({ sourceText, sourceName, brief }) {
  if (!sourceText?.trim()) throw new Error('Complete source material is required');
  const system = readDesignSystem();
  validateSemanticBrief(brief, system);
  const contract = compileDesignContract(brief, system);
  validateDesignContract(contract, brief, system);

  const sourceHash = sha256(sourceText);
  const briefHash = sha256(jsonText(brief));
  const contractHash = sha256(jsonText(contract));
  const fingerprint = contractFingerprint(sourceHash, briefHash, contractHash);
  const handoffId = `fwbd-${fingerprint.slice(0, 16)}`;

  const handoff = {
    protocol: HANDOFF_PROTOCOL,
    state: 'ready-for-native-production',
    handoffId,
    designSkill: {
      name: SKILL_NAME,
      version: SKILL_VERSION,
      status: 'active'
    },
    activationReceipt: {
      designSkill: 'active',
      handoff: 'verified',
      style: contract.style.id,
      styleName: contract.style.name,
      composition: contract.page.archetype,
      contractFingerprint: fingerprint
    },
    source: {
      name: sourceName || 'source-material.md',
      bytes: Buffer.byteLength(sourceText),
      sha256: sourceHash,
      content: sourceText
    },
    artifacts: {
      semanticBriefSha256: briefHash,
      designContractSha256: contractHash
    },
    payload: {
      semanticBrief: brief,
      designContract: contract
    },
    nativeProductionRules: [
      'Use the embedded complete source; do not replace it with a shorter summary.',
      'Treat payload.designContract as authoritative. Native defaults may not override its style, composition, hierarchy, region plan or component rules.',
      'Preserve every required semantic reference and its exact value, unit, uncertainty, owner and timing.',
      'Choose topology and coordinates inside the declared aspect-ratio range; do not mechanically stack full-width rows.',
      'Render and inspect locally, write to Feishu, query the live board back, and evaluate the live image.',
      'Do not deliver unless the final response reports this handoff ID, style, composition and contract fingerprint.'
    ]
  };

  verifyNativeHandoff(handoff);
  return handoff;
}

export function verifyNativeHandoff(handoff) {
  if (!handoff || handoff.protocol !== HANDOFF_PROTOCOL) throw new Error('Unsupported or missing native handoff protocol');
  if (handoff.state !== 'ready-for-native-production') throw new Error('Native handoff is not ready for production');
  if (handoff.designSkill?.name !== SKILL_NAME || handoff.designSkill?.version !== SKILL_VERSION) {
    throw new Error('Native handoff was not produced by the current design Skill');
  }
  if (handoff.designSkill?.status !== 'active') throw new Error('Design Skill is not active in the handoff');

  const sourceText = handoff.source?.content;
  const brief = handoff.payload?.semanticBrief;
  const contract = handoff.payload?.designContract;
  if (!sourceText || !brief || !contract) throw new Error('Native handoff payload is incomplete');

  const sourceHash = sha256(sourceText);
  const briefHash = sha256(jsonText(brief));
  const contractHash = sha256(jsonText(contract));
  if (sourceHash !== handoff.source.sha256) throw new Error('Native handoff source hash mismatch');
  if (briefHash !== handoff.artifacts?.semanticBriefSha256) throw new Error('Native handoff semantic brief hash mismatch');
  if (contractHash !== handoff.artifacts?.designContractSha256) throw new Error('Native handoff design contract hash mismatch');

  const system = readDesignSystem();
  validateSemanticBrief(brief, system);
  validateDesignContract(contract, brief, system);
  const fingerprint = contractFingerprint(sourceHash, briefHash, contractHash);
  const expectedId = `fwbd-${fingerprint.slice(0, 16)}`;
  if (handoff.handoffId !== expectedId) throw new Error('Native handoff ID mismatch');

  const receipt = handoff.activationReceipt;
  if (
    receipt?.designSkill !== 'active' ||
    receipt?.handoff !== 'verified' ||
    receipt?.style !== contract.style.id ||
    receipt?.styleName !== contract.style.name ||
    receipt?.composition !== contract.page.archetype ||
    receipt?.contractFingerprint !== fingerprint
  ) {
    throw new Error('Native handoff activation receipt mismatch');
  }
  return handoff;
}

export function activationReceiptLines(handoff) {
  verifyNativeHandoff(handoff);
  const receipt = handoff.activationReceipt;
  return [
    'DESIGN_SKILL=active',
    'DESIGN_HANDOFF=verified',
    `DESIGN_STYLE=${receipt.style}`,
    `DESIGN_COMPOSITION=${receipt.composition}`,
    `DESIGN_CONTRACT=${receipt.contractFingerprint}`,
    `DESIGN_HANDOFF_ID=${handoff.handoffId}`
  ];
}

function paletteLines(colors) {
  return Object.entries(colors).map(([role, value]) => `- ${role}: ${value}`).join('\n');
}

export function nativeHandoffMarkdown(handoff) {
  verifyNativeHandoff(handoff);
  const contract = handoff.payload.designContract;
  const regions = contract.regions.map((region) =>
    `| ${region.readingOrder} | ${region.role} | ${region.component} | ${region.span} | ${region.emphasis} | ${region.sourceRefs.join(', ')} |`
  ).join('\n');
  return `# Verified Native Whiteboard Handoff

This file is generated. The embedded JSON handoff is authoritative.

## Activation receipt

\`\`\`text
${activationReceiptLines(handoff).join('\n')}
\`\`\`

The design Skill is active. Do not use the native whiteboard's default visual style.

## Required visual system

- Style: **${contract.style.name}** (\`${contract.style.id}\`, confidence: ${contract.style.confidence})
- Composition: **${contract.page.archetype}**
- Canvas ratio: target ${contract.page.aspectRatio.target}:1; allowed ${contract.page.aspectRatio.minimum}-${contract.page.aspectRatio.maximum}:1
- Density: ${contract.page.density}
- Grid: ${contract.page.grid}
- Balance: ${contract.page.balance}

### Semantic colors

${paletteLines(contract.style.semanticColors)}

## Required region plan

| Order | Role | Component | Span | Emphasis | Source refs |
|---:|---|---|---|---|---|
${regions}

## Production rules

${handoff.nativeProductionRules.map((rule) => `- ${rule}`).join('\n')}

## Quality gates

${contract.qualityGates.map((gate) => `- ${gate}`).join('\n')}

## Stop condition

If the JSON handoff is missing, unverified, hash-mismatched or not available to the native producer,
stop before any Feishu write. Never silently fall back to the native default style.
`;
}

export function readAndVerifyHandoff(file) {
  const handoff = JSON.parse(fs.readFileSync(file, 'utf8'));
  return verifyNativeHandoff(handoff);
}
