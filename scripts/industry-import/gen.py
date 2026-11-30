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
    # December 2026 batch ("industry 2" folder)
    ('A2000_Aerospace', 'aerospace', 'AEROSPACE', 'as'),
    ('A2000_Automotive', 'automotive', 'AUTOMOTIVE', 'au'),
    ('A2000_Building_Materials', 'building-materials', 'BUILDING_MATERIALS', 'bm'),
    ('A2000_Chemical', 'chemical', 'CHEMICAL', 'ch'),
    ('A2000_Computer', 'computer', 'COMPUTER', 'cm'),
    ('A2000_Culture', 'culture', 'CULTURE', 'cu'),
    ('A2000_Defense', 'defense', 'DEFENSE', 'df'),
    ('A2000_Energy', 'energy', 'ENERGY', 'eg'),
    ('A2000_Hospitality', 'hospitality', 'HOSPITALITY', 'hs'),
    ('A2000_Insurance', 'insurance', 'INSURANCE', 'ins'),
    ('A2000_Legal', 'legal', 'LEGAL', 'lg'),
    ('A2000_Manufacturing', 'manufacturing', 'MANUFACTURING', 'mf'),
    ('A2000_Marketing', 'marketing', 'MARKETING', 'mk'),
    ('A2000_Mass_Media', 'mass-media', 'MASS_MEDIA', 'mm'),
    ('A2000_Mining', 'mining', 'MINING', 'mn'),
    ('A2000_Music', 'music', 'MUSIC', 'mu'),
    ('A2000_Petroleum', 'petroleum', 'PETROLEUM', 'pe'),
    ('A2000_Publishing', 'publishing', 'PUBLISHING', 'pb'),
    ('A2000_Real_Estate', 'real-estate', 'REAL_ESTATE', 're'),
    ('A2000_Retail', 'retail', 'RETAIL', 'rt'),
    ('A2000_Service', 'service', 'SERVICE', 'sv'),
    ('A2000_Shipping', 'shipping', 'SHIPPING', 'sh'),
    ('A2000_Software', 'software', 'SOFTWARE', 'sw'),
    ('A2000_Sports', 'sports', 'SPORTS', 'sp'),
    ('A2000_Support', 'support', 'SUPPORT', 'su'),
    ('A2000_Technology', 'technology', 'TECHNOLOGY', 'tc'),
    ('A2000_Telecommunications', 'telecommunications', 'TELECOM', 'tl'),
    ('A2000_Television', 'television', 'TELEVISION', 'tv'),
    ('A2000_Transportation', 'transportation', 'TRANSPORTATION', 'tr'),
    ('A2000_Travel', 'travel', 'TRAVEL', 'trv'),
    ('A2000_Venture_Capital', 'venture-capital', 'VENTURE_CAPITAL', 'vc'),
    ('A2000_Water', 'water', 'WATER', 'wa'),
]
WORDS = {2: 'two', 3: 'three', 4: 'four'}
DEFAULT_DECLARATION = ('I confirm that the information provided is accurate to the best of my knowledge and may be used by '
                       'A2000 to prepare the AI Enablement discovery assessment.')

# Newer documents do not say who should answer each section; infer it from the section title.
DEPTS = [
    (r'company profile|organisation profile', 'Owner / Managing Director'),
    (r'business priorities', 'Leadership team'),
    (r'ai readiness|expectations', 'Leadership & IT'),
    (r'additional notes|sign-off', 'Leadership team'),
    (r'technology|data|cyber|systems', 'IT / Data team'),
    (r'finance|hr\b|administration|actuarial|fund operations', 'Finance, HR & Administration'),
    (r'procurement|supplier|purchas|supply chain|sourcing', 'Procurement / Supply Chain'),
    (r'quality|compliance|safety|hse|regulat|risk|fraud|security|governance|rights', 'Quality, Risk & Compliance'),
    (r'sales|customer|client|guest|marketing|subscriber|audience|fans|members|traveller|tenant|enquir|lp relations|fundraising', 'Sales & Customer teams'),
    (r'engineering|design|development|formulation|r&d|research|product|repertoire|songwriting|editorial|content|newsroom|exploration|geology|deal|screening|diligence', 'Product / Specialist teams'),
]
def dept_for(title):
    t = title.lower()
    return next((d for pat, d in DEPTS if re.search(pat, t)), 'Operations')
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
            out['maxSelect'] = q['max']; out['helpText'] = f"Choose up to {WORDS.get(q['max'], q['max'])}."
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
    if not q.get('followup'): return [out]
    # The document leaves a writing line under this choice question: keep it as its own optional field.
    dkey = f'{key}_details'
    used.add(dkey)
    return [out, {'key': dkey, 'label': q['followup'], 'type': 'textarea'}]

def build(doc, p):
    used, sections = set(), []
    for s in doc['sections']:
        qs = s['questions']; out = []
        if s['n'] == 1 and doc.get('format') == 'v2':
            out += contact_fields(p, 'organisation')
            used.update(o['key'] for o in out)
        elif s['n'] == 1:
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
        for q in qs: out += convert(q, p, s['n'], used)
        sections.append({'number': s['n'], 'key': slug(s['title'], 5), 'title': f"{s['n']}. {s['title']}",
                         'defaultDepartment': s['dept'] or dept_for(s['title']), 'description': s['desc'], 'questions': out})
    if doc.get('format') == 'v2':
        last = sections[-1]
        last['questions'].append({'key': f'{p}_q{last["number"]}_filled_designation_date', 'label': 'Filled by, designation & date',
                                  'type': 'text', 'helpText': doc.get('declaration') or DEFAULT_DECLARATION, 'required': True})
    return sections

if __name__ == '__main__':
    jdir, outdir = sys.argv[1], sys.argv[2]
    files = os.listdir(jdir)
    for pre, iid, const, p in IND:
        f = next((x for x in files if x.startswith(pre)), None)
        if f is None: continue
        doc = json.load(open(os.path.join(jdir, f)))
        secs = build(doc, p)
        body = (f'import type {{ SectionDefinition }} from "./hospital-seed";\n\n'
                f'/** {doc["title"]} - converted from {f.replace(".json", "")}. */\n'
                f'export const {const}_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = {ts(secs)};\n')
        body = re.sub(r'"(\w+)":', r'\1:', body)  # unquote object keys
        open(os.path.join(outdir, f'{iid}-seed.ts'), 'w').write(body)
        nq = sum(len(s['questions']) for s in secs)
        print(f'{iid}: {doc["title"]} | {len(secs)} sections, {nq} questions | title={doc["title"]}')
