import json, sys
d = json.load(open(sys.argv[1]))
print('#', d['title'], d['ref']); print('INTRO:', d['intro'])
for s in d['sections']:
    print(f"\n== {s['n']}. {s['title']} | {s['desc']} | {s['dept']}")
    for q in s['questions']:
        t = q['type'] + (f"≤{q['max']}" if q.get('max') else '')
        line = f"{q['n']} [{t}{'*' if q['required'] else ''}] {q['label']}"
        if 'options' in q: line += ' :: ' + ' | '.join(q['options'])
        if q['type'] == 'grid': line += ' :: cols=' + '/'.join(q['columns']) + ' rows=' + ' | '.join(q['rows'])
        if q['type'] == 'rank': line += ' :: ' + ' | '.join(q['rows'])
        print(line)
        if q['type'] == 'indicators':
            for r in q['rows']: print('     -', r['label'], '::', ' | '.join(r['options']))
        if q.get('_leftover'): print('     !! LEFTOVER', q['_leftover'])
