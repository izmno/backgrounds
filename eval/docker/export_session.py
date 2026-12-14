# SPDX-License-Identifier: AGPL-3.0-or-later
"""Copies everything Hermes kept about this run out of its throwaway home into /out/hermes/.

  /out/hermes/state/<table>.jsonl   every row of every table in state.db (messages with reasoning,
                                    tool calls and full tool output, system prompts, sessions, ...)
  /out/hermes/logs/...              Hermes's log files
  /out/hermes/config.yaml           the config the run used
  /out/session.json                 per-run totals: tokens, reasoning tokens, cost

auth.json and lock/pid files are not copied, and the API key is replaced with [REDACTED]
wherever it appears.
"""
import json
import os
import shutil
import sqlite3
from pathlib import Path

home = Path(os.environ["HERMES_HOME"])
out = Path("/out")
dest = out / "hermes"
secrets = [v for k, v in os.environ.items() if k.endswith("_API_KEY") and len(v) >= 8]


def redact(text: str) -> str:
    for s in secrets:
        text = text.replace(s, "[REDACTED]")
    return text


def jsonable(v):
    return v.decode("utf-8", "replace") if isinstance(v, (bytes, bytearray)) else v


dest.mkdir(parents=True, exist_ok=True)

# Session store: every table, skipping SQLite's full-text-search shadow tables.
db_path = home / "state.db"
totals = {"sessions": [], "assistant_messages_with_reasoning": 0}
if db_path.exists():
    db = sqlite3.connect(db_path)
    db.row_factory = sqlite3.Row
    (dest / "state").mkdir(exist_ok=True)
    tables = [r[0] for r in db.execute("select name from sqlite_master where type = 'table'")]
    for t in tables:
        if "_fts" in t or t.startswith("sqlite_"):
            continue
        rows = [dict(r) for r in db.execute(f'select * from "{t}"')]
        if not rows:
            continue
        with open(dest / "state" / f"{t}.jsonl", "w") as f:
            for r in rows:
                f.write(redact(json.dumps({k: jsonable(v) for k, v in r.items()}, ensure_ascii=False)) + "\n")

    cols = ("model", "billing_provider", "message_count", "tool_call_count", "api_call_count", "input_tokens",
            "output_tokens", "cache_read_tokens", "reasoning_tokens", "estimated_cost_usd", "actual_cost_usd", "end_reason")
    totals["sessions"] = [dict(r) for r in db.execute(f"select {', '.join(cols)} from sessions")]
    totals["assistant_messages_with_reasoning"] = db.execute(
        "select count(*) from messages where role = 'assistant' and "
        "(coalesce(reasoning, '') != '' or coalesce(reasoning_content, '') != '' or reasoning_details is not null)"
    ).fetchone()[0]

(out / "session.json").write_text(json.dumps(totals, indent=2))

# Logs and config, as text, redacted.
for src in [home / "config.yaml", *sorted((home / "logs").rglob("*"))]:
    if not src.is_file():
        continue
    target = dest / src.relative_to(home)
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        target.write_text(redact(src.read_text(errors="replace")))
    except OSError:
        shutil.copyfile(src, target)
