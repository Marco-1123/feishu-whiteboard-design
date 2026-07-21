#!/usr/bin/env bash
set -euo pipefail

command -v node >/dev/null || { echo 'Node.js is required.' >&2; exit 1; }
command -v lark-cli >/dev/null || { echo 'lark-cli is required.' >&2; exit 1; }
lark-cli --version
npx -y @larksuite/whiteboard-cli@^0.2.12 -v
echo 'ok: Feishu whiteboard design prerequisites are available'

