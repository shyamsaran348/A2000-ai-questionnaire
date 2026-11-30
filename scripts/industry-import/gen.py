"""Generate src/lib/data/<id>-seed.ts files from the parsed industry JSON.

Usage: python3 -I gen.py <json folder> src/lib/data
Add a row to IND for each new document: (file-name prefix, route id, CONSTANT, key prefix).
"""
import json, re, sys, os

IND = [  # json file prefix, id, const, key prefix
    ('A2000_Advertising', 'advertising', 'ADVERTISING', 'ad'),
    ('A2000_Agriculture', 'agriculture', 'AGRICULTURE', 'ag'),
    ('A2000_Apparel', 'apparel', 'APPAREL', 'ap'),
    ('A2000_Architecture', 'architecture', 'ARCHITECTURE', 'ar'),
    ('A2000_Banking', 'banking', 'BANKING', 'bk'),
    ('A2000_Biotechnology', 'biotechnology', 'BIOTECHNOLOGY', 'bt'),
    ('A2000_Consulting', 'consulting', 'CONSULTING', 'cs'),
    ('A2000_Creative', 'creative', 'CREATIVE', 'cr'),
    ('A2000_Education', 'education', 'EDUCATION', 'ed'),
    ('A2000_Electronics', 'electronics', 'ELECTRONICS', 'el'),
    ('A2000_Entertainment', 'entertainment', 'ENTERTAINMENT', 'en'),
    ('A2000_TIC', 'testing-inspection-certification', 'TIC', 'tic'),
]
STOP = {'the','a','an','of','and','or','to','for','in','on','is','are','do','does','you','your','how','what','which','who','any','if','with','by','be','can','per','e','g','etc'}

def slug(text, words=4):
    t = re.sub(r'\(.*?\)', ' ', text.lower()).replace('&', ' ')
    w = [x for x in re.findall(r'[a-z0-9]+', t) if x not in STOP]
    return '_'.join(w[:words]) or 'q'

def ts(v, ind=0):
    return json.dumps(v, ensure_ascii=False, indent=2).replace('\n', '\n' + ' ' * ind)

def contact_fields(p, org):
    org = org.strip().capitalize()
    return [
        {'key': f'{p}_q1_company_name', 'label': f'{org} name', 'type': 'text', 'placeholder': f'Full registered name of the {org.lower()}', 'required': True},
        {'key': f'{p}_q1_contact_person', 'label': 'Contact person & designation', 'type': 'text', 'placeholder': 'e.g., Priya Sharma, Chief Operating Officer', 'required': True},
        {'key': f'{p}_q1_email', 'format': 'email', 'label': 'Email address', 'type': 'text', 'placeholder': 'name@company.com', 'required': True},
        {'key': f'{p}_q1_phone', 'format': 'phone', 'label': 'Phone / mobile number', 'type': 'text', 'placeholder': 'e.g., +91 98765 43210', 'required': True},
    ]

def convert(q, p, secn, used):
    label = q['label']
    out = {'key': None, 'label': label, 'type': None}
    t = q['type']
    if t == 'textarea':
        short = len(label) < 45 and re.search(r'\b(date|filled by|name|designation)\b', label, re.I)
        out['type'] = 'text' if short else 'textarea'
    elif t in ('checkbox', 'radio'):
        out['type'] = t; out['options'] = q['options']
        if q.get('max'):
            out['maxSelect'] = q['max']; out['helpText'] = f"Choose up to {'two' if q['max']==2 else q['max']}."
    elif t == 'grid':
        out['type'] = 'rating_grid'; out['gridColumns'] = q['columns']; out['gridRows'] = q['rows']
        if not re.match(r'^1', q['columns'][0]): out['helpText'] = 'Select one per row. Skip rows that do not apply.'
    elif t == 'rank':
        out['label'] = re.sub(r'\s*\(write 1, 2 and 3\)', '', label)
        out['type'] = 'rank'; out['gridRows'] = q['rows']; out['helpText'] = 'Choose your 1st, 2nd and 3rd priority.'
    elif t == 'indicators':
        out['type'] = 'indicators'; out['indicatorRows'] = q['rows']
        out['helpText'] = 'Approximate figures are fine. Select one per row and skip any that do not apply.'
    if q.get('help'): out['helpText'] = q['help']
    if q['required']: out['required'] = True
    key = f'{p}_q{secn}_{slug(out["label"])}'
    base, i = key, 2
    while key in used: key = f'{base}_{i}'; i += 1
    used.add(key); out['key'] = key
    return out

def build(doc, p):
    used, sections = set(), []
    for s in doc['sections']:
        qs = s['questions']; out = []
        if s['n'] == 1:
            first = qs[0]['label'].lower()
            m = re.match(r'^(\w+) name, contact person', first)
            if m:  # combined "X name, contact person..." + "Email, phone and locations"
                out += contact_fields(p, m.group(1))
                loc = re.search(r'(operating|operational) locations', qs[1]['label'], re.I)
                out.append({'key': f'{p}_q1_locations', 'label': f"{(loc.group(1) if loc else 'Operational').capitalize()} locations", 'type': 'text', 'placeholder': 'e.g., Head office in Chennai; branches in Bengaluru and Pune'})
                qs = qs[2:]
            else:  # older format: separate fields
                org = 'company'
                out += contact_fields(p, org)
                out[0]['label'] = qs[0]['label']; out[1]['label'] = qs[1]['label']; out[2]['label'] = qs[2]['label']; out[3]['label'] = qs[3]['label']
                out.append({'key': f'{p}_q1_locations', 'label': qs[4]['label'], 'type': 'text', 'placeholder': 'e.g., Head office in Chennai; branches in Bengaluru and Pune'})
                qs = qs[5:]
            used.update(o['key'] for o in out)
        out += [convert(q, p, s['n'], used) for q in qs]
        sections.append({'number': s['n'], 'key': slug(s['title'], 5), 'title': f"{s['n']}. {s['title']}",
                         'defaultDepartment': s['dept'], 'description': s['desc'], 'questions': out})
    return sections

if __name__ == '__main__':
    jdir, outdir = sys.argv[1], sys.argv[2]
    files = os.listdir(jdir)
    for pre, iid, const, p in IND:
        f = next(x for x in files if x.startswith(pre))
        doc = json.load(open(os.path.join(jdir, f)))
        secs = build(doc, p)
        body = (f'import type {{ SectionDefinition }} from "./hospital-seed";\n\n'
                f'/** {doc["title"]} - converted from {f.replace(".json", "")}. */\n'
                f'export const {const}_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = {ts(secs)};\n')
        body = re.sub(r'"(\w+)":', r'\1:', body)  # unquote object keys
        open(os.path.join(outdir, f'{iid}-seed.ts'), 'w').write(body)
        nq = sum(len(s['questions']) for s in secs)
        print(f'{iid}: {doc["title"]} | {len(secs)} sections, {nq} questions | title={doc["title"]}')
