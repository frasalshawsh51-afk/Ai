#!/usr/bin/env python3
"""Make shippable copies of the raw Claude Code stream-json transcripts.

Raw input  (private, never shipped): ~/.openclaw/workspace/tmp/aischool-private-runs/<run>.jsonl
Clean output (shipped):              runs/context-demo/transcripts/<run>.jsonl  +  <run>.md (summary)

Removed: session_id, uuid, request_id, API message id, written_at, credential_expires_at, every cost field
(total_cost_usd, costUSD, costBasis, fallback_credit), all rate_limit_event records, and from the init record
everything except a short whitelist (so plugin, skill, agent and slash-command lists, socket and memory paths go).
The home folder is replaced by /Users/<user>. Message content (prompts, replies, tool calls, tool results) is unchanged.
Usage: python3 -I scripts/clean-transcripts.py   (run from runs/context-demo)
"""
import json, os, re, sys
from datetime import datetime, timezone, timedelta

PRIVATE = os.path.expanduser('~/.openclaw/workspace/tmp/aischool-private-runs')
OUT = os.path.join(os.getcwd(), 'transcripts')
HOME = os.path.expanduser('~')
RUNS = {
    'run-without': 'التشغيل الأساسي في مجلد without (بلا ملفات تعليمات)',
    'run-with': 'التشغيل الأساسي في مجلد with (CLAUDE.md + AGENTS.md + الموجز + نظام التصميم)',
    'probe-context-with': 'فحص /context all في مجلد with (أمر محلي، بلا نموذج)',
    'probe-context-without': 'فحص /context all في مجلد without (أمر محلي، بلا نموذج)',
    'probe-context-inside-school': 'فحص /context all لو شغّلنا داخل مجلد المدرسة (أمر محلي، بلا نموذج)',
    'followup-rules-with': 'سؤال المتابعة في جلسة جديدة بلا أدوات (المحاولة 1، فشلت تقنيًا)',
    'followup-rules-with-readonly': 'سؤال المتابعة في جلسة جديدة بأدوات قراءة فقط (المحاولة 2)',
}
INIT_KEEP = ['type', 'subtype', 'cwd', 'tools', 'mcp_servers', 'model', 'permissionMode',
             'claude_code_version', 'output_style', 'additional_directories', 'sandbox_enabled']
DROP_EVERYWHERE = {'session_id', 'uuid', 'request_id', 'written_at', 'credential_expires_at',
                   'total_cost_usd', 'costUSD', 'costBasis', 'fallback_credit'}

def scrub(o):
    if isinstance(o, dict):
        return {k: scrub(v) for k, v in o.items() if k not in DROP_EVERYWHERE}
    if isinstance(o, list):
        return [scrub(v) for v in o]
    if isinstance(o, str):
        return o.replace(HOME, '/Users/<user>')
    return o

def clean_record(o):
    t = o.get('type')
    if t == 'rate_limit_event':
        return None
    if t == 'system' and o.get('subtype') == 'init':
        o = {k: o[k] for k in INIT_KEEP if k in o}
    if t == 'assistant' and isinstance(o.get('message'), dict):
        o = dict(o); o['message'] = {k: v for k, v in o['message'].items() if k != 'id'}
    return scrub(o)

def riyadh(ts):
    d = datetime.fromisoformat(ts.replace('Z', '+00:00')).astimezone(timezone(timedelta(hours=3)))
    return d.strftime('%Y-%m-%d %H:%M:%S') + ' (Asia/Riyadh)'

def short_input(name, inp):
    if name in ('Read', 'Write', 'Edit'):
        p = inp.get('file_path', '')
        return os.path.basename(p) if p else json.dumps(inp, ensure_ascii=False)
    if name in ('Glob', 'Grep'):
        return inp.get('pattern', '')
    return json.dumps(inp, ensure_ascii=False)[:120]

def main():
    os.makedirs(OUT, exist_ok=True)
    for run, label_ar in RUNS.items():
        src = os.path.join(PRIVATE, run + '.jsonl')
        if not os.path.exists(src):
            print('missing', src); continue
        raw = [json.loads(l) for l in open(src, encoding='utf-8') if l.strip()]
        meta = json.load(open(os.path.join(PRIVATE, run + '.meta.json')))
        prompt_file = {'probe': 'prompts/probe-context.txt', 'follo': 'prompts/followup-rules.txt'}.get(run[:5], 'prompts/request.txt')
        prompt = open(prompt_file, encoding='utf-8').read()
        cleaned = [c for c in (clean_record(o) for o in raw) if c is not None]
        with open(os.path.join(OUT, run + '.jsonl'), 'w', encoding='utf-8') as f:
            for c in cleaned:
                f.write(json.dumps(c, ensure_ascii=False) + '\n')
        init = next((o for o in raw if o.get('type') == 'system' and o.get('subtype') == 'init'), {})
        result = next((o for o in raw if o.get('type') == 'result'), {})
        stamps = [o['timestamp'] for o in raw if o.get('timestamp')]
        calls, texts = [], []
        for o in raw:
            if o.get('type') == 'assistant':
                for c in o['message'].get('content', []):
                    if c.get('type') == 'tool_use':
                        calls.append(f"- {c['name']} {short_input(c['name'], c.get('input', {}))}")
                    elif c.get('type') == 'text' and c.get('text', '').strip():
                        texts.append(c['text'])
        hooks = sum(1 for o in raw if o.get('type') == 'system' and 'hook' in str(o.get('subtype', '')))
        fm = {
            'run': run,
            'what': label_ar,
            'label': f"نتيجة حقيقية — Claude Code {init.get('claude_code_version', '?')}، {init.get('model', '?')}، 8 ديسمبر 2026",
            'cwd': scrub(init.get('cwd', meta.get('cwd'))),
            'started': riyadh(stamps[0]) if stamps else meta.get('started'),
            'claude_code_version': init.get('claude_code_version'),
            'model': init.get('model'),
            'models_used': list((result.get('modelUsage') or {}).keys()),
            'tools_available': init.get('tools'),
            'mcp_servers': init.get('mcp_servers'),
            'permission_mode': init.get('permissionMode'),
            'hook_events': hooks,
            'turns': result.get('num_turns'),
            'duration_s': round((result.get('duration_ms') or 0) / 1000, 1),
            'api_duration_s': round((result.get('duration_api_ms') or 0) / 1000, 1),
            'wall_seconds_incl_startup': meta.get('wall_seconds'),
            'exit_code': meta.get('exit_code'),
            'is_error': result.get('is_error'),
            'permission_denials': len(result.get('permission_denials') or []),
        }
        md = ['---'] + [f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in fm.items()] + ['---', '',
              '## Prompt (exact)', '', '```text', prompt, '```', '',
              '## Tool calls (in order)', ''] + (calls or ['- (none)']) + ['']
        if len(texts) > 1:
            md += ['## Text before the final reply (exact)', ''] + [t + '\n' for t in texts[:-1]]
        md += ['## Final reply (exact, unedited)', '', scrub(result.get('result', '')), '']
        with open(os.path.join(OUT, run + '.md'), 'w', encoding='utf-8') as f:
            f.write('\n'.join(md))
        print(f"{run}: {len(raw)} raw -> {len(cleaned)} clean records; turns={fm['turns']} duration={fm['duration_s']}s calls={len(calls)}")
    # verify: nothing private left
    bad = re.compile('|'.join([re.escape(os.path.basename(HOME)), 'alshawsh', 'gmail', 'session_id', '"uuid"', 'request_id', 'costUSD',
                               'total_cost_usd', 'rate_limit', 'messaging_socket', 'memory_paths', '"skills"', '"plugins"', '"slash_commands"']))
    for fn in sorted(os.listdir(OUT)):
        s = open(os.path.join(OUT, fn), encoding='utf-8').read()
        hits = sorted(set(bad.findall(s)))
        print(('LEAK ' if hits else 'ok   ') + fn, hits if hits else '')
        if fn.endswith('.jsonl'):
            for l in s.splitlines():
                json.loads(l)

if __name__ == '__main__':
    main()
