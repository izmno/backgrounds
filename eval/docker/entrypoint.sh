#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-or-later
# One eval run: a fresh Hermes home, the background skill if one is mounted at
# /skill, the prompt from /work/ASSIGNMENT.md, the stream-json transcript to
# /out/transcript.jsonl. Extra arguments are passed to `hermes chat`.
#
#   docker run ... -v <workdir>:/work -v <out>:/out [-v <skill>:/skill:ro] \
#     eval-hermes [hermes chat args]
#
# With "--probe" as the only argument it prints the isolation state instead.
set -eu

rm -rf "$HERMES_HOME"
mkdir -p "$HERMES_HOME/skills"
cp /opt/eval/config.yaml "$HERMES_HOME/config.yaml"

SKILL_ARGS=""
if [ -f /skill/SKILL.md ]; then
  name=$(sed -n 's/^name: *//p' /skill/SKILL.md | head -1)
  cp -R /skill "$HERMES_HOME/skills/$name"
  SKILL_ARGS="--skills $name"
fi

if [ "${1:-}" = "--probe" ]; then
  echo "hermes: $(hermes --version 2>&1 | head -1)"
  echo "skills in home: $(ls "$HERMES_HOME/skills" | tr '\n' ' ')"
  echo "skill args: ${SKILL_ARGS:-none}"
  echo "work: $(ls -A /work | tr '\n' ' ')"
  echo "can see repo: $(ls /repo 2>/dev/null && echo yes || echo no)"
  for url in https://api.anthropic.com/v1/models https://github.com https://example.com; do
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$url" || true)
    case "$code" in 000|403) echo "$url: blocked ($code)";; *) echo "$url: reachable (HTTP $code)";; esac
  done
  exit 0
fi

# shellcheck disable=SC2086
exec hermes chat \
  --query-file /work/ASSIGNMENT.md \
  --oneshot --format stream-json \
  --ignore-rules --yolo --source tool \
  --toolsets file,terminal,todo,skills \
  $SKILL_ARGS "$@" > /out/transcript.jsonl
