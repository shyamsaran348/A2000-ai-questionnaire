import json, sys, glob, os, re
for f in sorted(glob.glob(sys.argv[1] + '/*.json')):
    d = json.load(open(f)); name = os.path.basename(f)[:40]; issues = []
    nums = [s['n'] for s in d['sections']]
    if nums != list(range(1, len(nums)+1)): issues.append(f'section numbers {nums}')
    for s in d['sections']:
        if not s['dept']: issues.append(f'S{s["n"]} no dept')
        if not s['desc']: issues.append(f'S{s["n"]} no desc')
        exp = 1
        for q in s['questions']:
            a, b = q['n'].split('.')
            if int(b) != exp: issues.append(f'{q["n"]} numbering gap (expected .{exp})')
            exp = int(b) + 1
            if q.get('_leftover'): issues.append(f'{q["n"]} leftover {q["_leftover"]}')
            for o in q.get('options', []):
                if len(o) > 45 or re.search(r'select|\(', o, re.I): issues.append(f'{q["n"]} odd option {o!r}')
            if q['type'] in ('checkbox','radio') and len(q.get('options',[])) < 2: issues.append(f'{q["n"]} few options')
            if q['type'] == 'indicators':
                for r in q['rows']:
                    if not r['label'] or len(r['options']) < 2: issues.append(f'{q["n"]} bad row {r}')
                if not q['rows']: issues.append(f'{q["n"]} indicators empty')
            if q['type'] == 'grid' and (len(q['columns']) < 2 or not q['rows']): issues.append(f'{q["n"]} bad grid')
            if q['type'] == 'rank' and len(q['rows']) < 4: issues.append(f'{q["n"]} short rank {q["rows"]}')
            if q['type'] == 'textarea' and re.search(r'select|which (of|type)', q['label'], re.I): issues.append(f'{q["n"]} textarea? {q["label"]}')
    print(f'{name}: {len(issues)} issues'); [print('   ', i) for i in issues]
