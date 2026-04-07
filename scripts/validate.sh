#!/bin/sh
set -eu

ROOT="/home/adrianvc/Documentos/personal/adrianqac.github.io"
PROFILE="$ROOT/data/profile.json"

python3 - <<'PY'
import json
from pathlib import Path

profile_path = Path('/home/adrianvc/Documentos/personal/adrianqac.github.io/data/profile.json')
data = json.loads(profile_path.read_text())
required = [
    'headline',
    'name',
    'title',
    'summary',
    'focus_areas',
    'links',
    'impact_metrics',
    'leadership',
    'experience',
    'strategy_governance',
    'tech_depth',
    'board_ready_statement',
]
missing = [k for k in required if k not in data]
if missing:
    raise SystemExit(f'Missing keys: {missing}')
if not isinstance(data['experience'], list) or not data['experience']:
    raise SystemExit('experience must be a non-empty list')
print('Validation OK: profile.json has required structure')
PY

echo "Template validation passed."

