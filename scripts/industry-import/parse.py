"""Turn A2000 industry discovery documents (printable .pdf or .docx) into JSON.

Usage: python3 -I parse.py <folder of documents> <work folder for .txt> <output folder for .json>
Needs Ghostscript (`gs`) for PDFs. See README.md in this folder.
"""
import sys, re, json, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))

QRE = re.compile(r'^(\d+)\.(\d+)\s+(.*)$')
SECRE = re.compile(r'^Section\s+(\d+)\s*[-–]+\s*(.*)$')

def split_opts(line):
    line = line.replace('☐', '\t').replace('○', '\t')
    parts = re.split(r'\t|\s{2,}', line)
    out = []
    for p in parts:
        p = p.strip().rstrip('_').strip()
        if not p or p == '|': continue
        if re.match(r'^Other\s*:?\s*_*$', p): p = 'Other'
        out.append(p)
    return out

def kind_from(text):
    t = text.lower()
    if 'rank' in t and 'top three' in t: return 'rank'
    if 'per row' in t or 'performance indicators' in t: return 'rows'
    if 'up to two' in t: return 'multi2'
    if 'select all' in t: return 'multi'
    if 'select one' in t: return 'one'
    return None

MARKER = re.compile(r'\s*\((?:optional;?\s*)?(?:select|choose|tick)[^)]*\)\s*|\s*\(optional\)\s*|\s*\(rank top three\)\s*', re.I)

def clean_label(label):
    req = '*' in label
    label = label.replace('*', '')
    label = MARKER.sub(' ', label)
    label = re.sub(r'\s*Select one per row\.?\s*$', '', label, flags=re.I)
    label = re.sub(r'\s+', ' ', label).strip().rstrip(':').strip()
    return label, req

def finish(q):
    if q is None: return None
    raw = q['raw']
    label, req = clean_label(q['label'])
    k = q.get('kind') or kind_from(q['label'])
    out = {'n': q['n'], 'label': label, 'required': req}
    if 'Declaration' in label:
        label, decl = label.split('Declaration', 1)
        out['label'] = label.strip(); out['help'] = decl.strip(); raw = []
    if raw and re.match(r'^Area\b', raw[0]) and len(split_opts(raw[0])) >= 3:
        k = 'rows'
    if k == 'rank':
        out['type'] = 'rank'; out['rows'] = [r for r in raw if r] or [t[0] for t in (q.get('table') or [])[1:]]
        rows = []
        for r in out['rows']:
            if re.match(r'^(Business area|Area)\b.*Rank', r) or re.match(r'^\(rank', r, re.I): continue
            rows += split_opts(re.sub(r'^_+\s*', '', r))
        out['rows'] = rows
    elif k == 'rows':
        # grid (shared columns) or indicators (each row its own options)
        if raw and re.match(r'^(Area|Activity|Stage|Function|Department|Process)\b', raw[0]) and len(split_opts(raw[0])) >= 3:
            cols = split_opts(raw[0])[1:]
            out['type'] = 'grid'; out['columns'] = cols
            out['rows'] = [split_opts(r)[0] for r in raw[1:] if split_opts(r)]
        elif q.get('table'):
            t = q['table']
            out['type'] = 'grid'; out['columns'] = t[0][1:]; out['rows'] = [r[0] for r in t[1:]]
        else:
            rows, cur = [], []
            for r in raw:
                if '○' in r and not r.lstrip().startswith('○'):
                    lab, rest = r.split('○', 1)
                    cur.append(lab.strip()); r = '○' + rest
                parts = split_opts(r)
                if len(parts) >= 2 or (r.lstrip().startswith(('○','☐')) ):
                    rows.append({'label': ' '.join(cur).strip(), 'options': parts}); cur = []
                else:
                    cur.append(r.strip())
            if cur: out['_leftover'] = cur
            out['type'] = 'indicators'; out['rows'] = rows
            if re.search(r'use recent typical figures', ' '.join(cur), re.I): pass
    elif k in ('multi', 'multi2', 'one'):
        opts, left, right = [], [], []
        for r in raw:
            if re.match(r'^(select all that apply|select one)\.?$', r.strip(), re.I): continue
            parts = split_opts(r)
            opts += parts
            left += parts[:1]; right += parts[1:]
        if COLUMN_MAJOR: opts = left + right
        out['type'] = 'checkbox' if k != 'one' else 'radio'
        if k == 'multi2' or 'up to two' in q['label'].lower(): out['max'] = 2
        out['options'] = opts
    else:
        out['type'] = 'textarea'
        if raw: out['_leftover'] = raw
    return out

COLUMN_MAJOR = False

def parse_lines(lines, src):
    doc = {'source': src, 'title': None, 'ref': None, 'intro': None, 'sections': []}
    sec = q = None
    pending_tbl = None
    i = 0
    seen_title = False
    def close():
        nonlocal q
        if q is not None and sec is not None:
            sec['questions'].append(finish(q))
        q = None
    while i < len(lines):
        line = lines[i]; i += 1
        if isinstance(line, list):  # table rows
            if q is not None: q['table'] = line
            continue
        s = line.strip()
        if not s: continue
        if re.match(r'^_+$', s): continue
        if re.search(r'Confidential\s+Page \d+ of \d+', s): continue
        if s.startswith('Ref:'): doc['ref'] = s.split(':',1)[1].strip(); continue
        if doc['title'] is None and re.search(r'Discovery Assessment', s) and not s.startswith('A2000'):
            doc['title'] = s; continue
        if doc['title'] and s == doc['title']: continue  # running header
        m = SECRE.match(s)
        if m and '(continued)' in m.group(2):
            close(); continue
        if m:
            close()
            sec = {'n': int(m.group(1)), 'title': m.group(2).strip(), 'desc': '', 'dept': '', 'questions': []}
            doc['sections'].append(sec); continue
        if sec is None:
            if s.startswith(('Purpose:', '•  Purpose:', '• Purpose:')) or (doc['intro'] is not None and not s.startswith(('Organisation','Completed','Date','How to complete'))):
                doc['intro'] = ((doc['intro'] or '') + ' ' + re.sub(r'^•\s*', '', s)).strip()
            continue
        if s.startswith('Typically answered by:'):
            sec['dept'] = s.split(':',1)[1].strip(); continue
        m = QRE.match(s)
        if m and int(m.group(1)) == sec['n']:
            close()
            q = {'n': f"{m.group(1)}.{m.group(2)}", 'label': m.group(3), 'raw': [], 'kind': kind_from(m.group(3))}
            continue
        if q is None:
            sec['desc'] = (sec['desc'] + ' ' + s).strip(); continue
        k = kind_from(s) if re.match(r'^\(?(select|choose|optional|tick|use recent)', s, re.I) else None
        if k and not q['raw']:
            q['kind'] = q['kind'] or k
            if k == 'multi2': q['kind'] = 'multi2'
            continue
        if re.match(r'^\(?(optional|use recent)', s, re.I) and not q['raw']:
            if 'per row' in s.lower(): q['kind'] = 'rows'
            continue
        if q['kind'] is None and not q['raw'] and not s.startswith(('☐','○','_____')) and len(split_opts(s)) == 1:
            q['label'] += ' ' + s; continue   # wrapped label
        q['raw'].append(s if not s.startswith('_____') else s)
    close()
    return doc

def pdf_lines(path, pdf=None):
    """Text of a PDF via Ghostscript (cached next to the JSON output)."""
    if not os.path.exists(path):
        subprocess.run(['gs', '-q', '-dNOPAUSE', '-dBATCH', '-sDEVICE=txtwrite', f'-sOutputFile={path}', pdf], check=True)
    return open(path, encoding='utf-8').read().splitlines()

def docx_lines(path):
    import zipfile, xml.etree.ElementTree as ET
    W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
    tx=lambda el: ''.join(t.text or '' for t in el.iter(W+'t')).strip()
    body=ET.fromstring(zipfile.ZipFile(path).read('word/document.xml')).find(W+'body')
    out=[]
    for el in body:
        if el.tag==W+'p':
            t=tx(el)
            if t: out.append(t)
        elif el.tag==W+'tbl':
            out.append([[tx(tc) for tc in tr.findall(W+'tc')] for tr in el.iter(W+'tr')])
    return out

if __name__ == '__main__':
    src, txtdir, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
    for f in sorted(os.listdir(src)):
        p = os.path.join(src, f); base = os.path.splitext(f)[0]
        if f.endswith('.pdf'): lines = pdf_lines(os.path.join(txtdir, base + '.txt'), p)
        elif f.endswith('.docx'): lines = docx_lines(p)
        else: continue
        # Older printable layout lists choices down each column instead of across.
        COLUMN_MAJOR = f.startswith(('A2000_Advertising', 'A2000_Agriculture'))
        doc = parse_lines(lines, f)
        json.dump(doc, open(os.path.join(outdir, base + '.json'), 'w'), ensure_ascii=False, indent=1)
        nq = sum(len(s['questions']) for s in doc['sections'])
        print(f"{base}: {doc['title']} | ref={doc['ref']} | {len(doc['sections'])} sections, {nq} questions")
