#!/usr/bin/env node

import { spawnSync } from 'node:child_process';

const result = spawnSync(
  'lark-cli',
  ['auth', 'status', '--json', '--verify'],
  {
    encoding: 'utf8',
    env: {
      ...process.env,
      LARK_CLI_ENABLE_UPDATE_NOTIFIER: '0',
      LARK_CLI_ENABLE_SKILL_NOTIFIER: '0'
    }
  }
);

if (result.status !== 0) {
  console.error('Lark session check failed. Do not retry or start another login automatically.');
  process.exit(2);
}

let status;
try {
  status = JSON.parse(result.stdout);
} catch {
  console.error('Lark session returned non-JSON output. Do not retry automatically.');
  process.exit(2);
}

const user = status.identities?.user;
if (status.verified === true && user?.verified === true && user?.available === true) {
  console.log(JSON.stringify({
    ok: true,
    identity: 'user',
    status: user.status,
    tokenStatus: user.tokenStatus ?? 'verified',
    rule: 'proceed-without-login'
  }));
  process.exit(0);
}

console.error(JSON.stringify({
  ok: false,
  identity: 'user',
  status: user?.status ?? 'unknown',
  rule: 'stop-after-one-check-no-automatic-login'
}));
process.exit(2);
