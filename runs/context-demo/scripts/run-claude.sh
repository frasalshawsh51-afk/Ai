#!/bin/zsh
# Runs ONE genuine Claude Code print-mode session in a project folder and keeps the raw stream privately.
# Usage: run-claude.sh <project-folder> <run-name> <prompt-file> [tools]
#   tools defaults to "Read,Write,Edit,Glob,Grep"; pass "" for a session with no tools.
# Raw output (never shipped): $PRIVATE/<run-name>.jsonl, .stderr, .meta.json
# Conditions (same for every run): Claude Code in print mode, model alias "sonnet", file tools only,
# acceptEdits, anything that would need a permission prompt is denied, user settings/plugins/hooks
# not loaded (--setting-sources project), no MCP servers, auto memory off, 600 s hard timeout.
set -u
DIR="$1"; NAME="$2"; PROMPT_FILE="$3"; TOOLS="${4-Read,Write,Edit,Glob,Grep}"
PRIVATE="$HOME/.openclaw/workspace/tmp/aischool-private-runs"
mkdir -p "$PRIVATE"
PROMPT="$(cat "$PROMPT_FILE")"
cd "$DIR" || exit 2
START_ISO="$(date '+%Y-%m-%dT%H:%M:%S%z')"; START_S=$(date +%s)
if [ -n "$TOOLS" ]; then
  CLAUDE_CODE_DISABLE_AUTO_MEMORY=1 perl -e 'alarm 600; exec @ARGV' claude -p "$PROMPT" \
    --model sonnet \
    --permission-mode acceptEdits \
    --tools "$TOOLS" \
    --allowedTools "$TOOLS" \
    --permission-prompts none \
    --setting-sources project \
    --strict-mcp-config \
    --include-hook-events \
    --output-format stream-json --verbose \
    < /dev/null > "$PRIVATE/$NAME.jsonl" 2> "$PRIVATE/$NAME.stderr"
else
  CLAUDE_CODE_DISABLE_AUTO_MEMORY=1 perl -e 'alarm 600; exec @ARGV' claude -p "$PROMPT" \
    --model sonnet \
    --permission-mode acceptEdits \
    --tools "" \
    --permission-prompts none \
    --setting-sources project \
    --strict-mcp-config \
    --include-hook-events \
    --output-format stream-json --verbose \
    < /dev/null > "$PRIVATE/$NAME.jsonl" 2> "$PRIVATE/$NAME.stderr"
fi
CODE=$?
END_S=$(date +%s)
printf '{"run":"%s","cwd":"%s","started":"%s","wall_seconds":%d,"exit_code":%d,"tools":"%s","claude_version":"%s"}\n' \
  "$NAME" "$DIR" "$START_ISO" $((END_S-START_S)) $CODE "$TOOLS" "$(claude --version 2>/dev/null | head -1)" > "$PRIVATE/$NAME.meta.json"
cat "$PRIVATE/$NAME.meta.json"
exit $CODE
