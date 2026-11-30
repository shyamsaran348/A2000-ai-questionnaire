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

# ---------------------------------------------------------------------------
# Newer layout ("AI REQUIREMENT GATHERING QUESTIONNAIRE"): questions numbered 1..N straight
# through the document, section headings either "2. Business Priorities" or unnumbered.
# ---------------------------------------------------------------------------

V2_END = re.compile(r'^(Declaration|Respondent confirmation|Confirmation$|I confirm|Name:|Signature:|Completed by|Date:|'
                    r'Information [Gg]athered|How the information|Opportunity Mapping|Important\b|Responsible Use|'
                    r'Confidentiality, Privilege|Defence Information|Additional Notes$|These are)')
V2_Q = re.compile(r'^(\d+)\.\s+(.*)$')

def v2_split_opts(line):
    out = []
    for p in split_opts(line):
        # "Not applicable / Other: ____" -> two choices
        m = re.match(r'^(.*?)\s*/\s*Other\s*:?\s*_*$', p)
        if m and m.group(1): out += [m.group(1).strip(), 'Other']; continue
        p = re.sub(r'\s*:\s*_*$', '', p).strip()
        if re.match(r'^Other\b', p) and len(p) < 12: p = 'Other'
        if p: out.append(p)
    return out

SINGLE_LABEL = re.compile(
    r'^(how many|how large|how big|approximately|roughly|what is (the|your) (approximate|estimated|typical|average|single|largest|'
    r'biggest|main|primary|overall|current|annual|monthly)|what (percentage|proportion|share)|what is your approximate|how (often|frequently|long|quickly|fast|'
    r'reliable|complete|well|easily|mature|accurate|consistent|confident|much|ready|prepared|important|satisfied|centrali[sz]ed|standardi[sz]ed|'
    r'digiti[sz]ed|formal|automated|predictable|effectively|comfortable|open)|when\b|for how many|are |is |can |do you have|does |has |have |would |which level|what level|'
    r'what (implementation )?budget|what stage|which stage|what size|which (statement|option) best|what is the estimated)', re.I)

def v2_kind(label, opts):
    t = label.lower()
    if re.search(r'\brank\b', t) or re.search(r'top (three|3)\b', t): return 'rank', None
    m = re.search(r'(select|choose|tick) (up to|a maximum of|no more than) (two|three|four|2|3|4)', t)
    if m: return 'multi', {'two': 2, 'three': 3, 'four': 4}.get(m.group(3), int(m.group(3)) if m.group(3).isdigit() else 3)
    if re.search(r'(select|tick) all|all that apply', t): return 'multi', None
    if re.search(r'\((select|choose|tick) one\)|select one\b|choose one\b', t): return 'one', None
    m = re.match(r'^which (two|three) ', t)
    if m: return 'multi', 2 if m.group(1) == 'two' else 3
    numeric = sum(bool(re.search(r'\d|₹|%', o)) for o in opts) >= max(3, len(opts) - 2)
    if re.search(r'\bbest describes\b|^which level\b', t): return 'one', None
    if re.match(r'^(which|who are|what are)\b', t) and not numeric: return 'multi', None
    if re.search(r'\bsingle\b|\blargest\b|\bbiggest (?!difference)|\bis most common\b|^how (are|is) (your )?(business |marketing )?systems connected|^how would you prefer', t):
        return 'one', None
    if SINGLE_LABEL.match(label): return 'one', None
    ol = ' | '.join(opts).lower()
    if re.search(r'\bcombination\b|\bmix of\b|\bmixed\b|\bvaries\b|\bdepends\b', ol): return 'one', None
    if sum(bool(re.search(r'\d|₹|%', o)) for o in opts) >= max(3, len(opts) - 2): return 'one', None
    if re.search(r'^(yes|no)\b', ol) or re.search(r'\| (yes|no|partly|partially)\b', ol): return 'one', None
    return 'multi', None

V2_MARK = re.compile(r'\s*\((?:optional;?\s*)?(?:select|choose|tick)[^)]*\)\s*|\s*\b(?:Rank|Please rank) (?:1 to 3|1[–-]3|your top three)[^.?]*\.?\s*$|'
                     r'\s*(?:Select|Choose|Tick) (?:all that apply|one|up to (?:two|three|four|\d))\.?\s*$', re.I)

def v2_finish(q):
    label = V2_MARK.sub(' ', q['label'])
    label = re.sub(r'\s+', ' ', label).strip()
    out = {'n': q['n'], 'label': label, 'required': False}
    opts = q['opts']
    if not opts:
        out['type'] = 'textarea'; return out
    kind, mx = v2_kind(q['label'] + ' ' + ' '.join(q['notes']), opts)
    if kind == 'rank':
        out['type'] = 'rank'; out['rows'] = opts
    else:
        out['type'] = 'checkbox' if kind == 'multi' else 'radio'
        out['options'] = opts
        if mx: out['max'] = mx
    if q['notes']: out['help'] = ' '.join(q['notes'])
    if q['blank_after']:
        # A writing line under a choice question: keep the free-text part as its own field.
        m = re.match(r'^(.*?\?)\s+(.+)$', out['label'])
        if m:
            out['label'] = m.group(1); out['followup'] = m.group(2)
        else:
            out['followup'] = 'Please add any details or examples.'
    return out

def parse_v2(lines, src):
    doc = {'source': src, 'format': 'v2', 'title': None, 'ref': None, 'intro': None, 'sections': [], 'declaration': None}
    S = [l for l in lines if isinstance(l, str)]
    for i, l in enumerate(S):
        if l.strip().upper() == 'AI REQUIREMENT GATHERING QUESTIONNAIRE':
            doc['title'] = S[i - 1].strip().title().replace(' And ', ' and ').replace('&', '&'); break
    expected, sec, q, started, ended = 1, None, None, False, False
    def close():
        nonlocal q
        if q is not None: sec['questions'].append(v2_finish(q))
        q = None
    def is_q(j, n):
        m = V2_Q.match(S[j].strip()) if j < len(S) else None
        return bool(m) and int(m.group(1)) == n
    for i, raw in enumerate(S):
        s = raw.strip()
        if not s or ended: continue
        m = V2_Q.match(s)
        # Section heading: a numbered line whose number is not the next question number,
        # a numbered line followed by the real question with the same number, or a plain line followed by the next question.
        heading = None
        if m and (int(m.group(1)) != expected or is_q(i + 1, expected)) and is_q(i + 1, expected) and '?' not in s:
            heading = m.group(2).strip()
        elif not m and not s.startswith(('☐', '_')) and is_q(i + 1, expected) and (started or 'profile' in s.lower()):
            heading = s
        if heading:
            close(); started = True
            sec = {'n': len(doc['sections']) + 1, 'title': heading, 'desc': '', 'dept': '', 'questions': []}
            doc['sections'].append(sec); continue
        if not started:
            if re.match(r'^(Purpose|Scope)\b', s): doc['intro'] = ((doc['intro'] or '') + ' ' + s).strip()
            continue
        if m and int(m.group(1)) == expected:
            close()
            q = {'n': f"{sec['n']}.{len(sec['questions']) + 1}", 'doc_n': expected, 'label': m.group(2).strip(), 'opts': [], 'notes': [], 'blank_after': False}
            expected += 1; continue
        if V2_END.match(s):
            close(); ended = True; continue
        if q is None:
            sec['desc'] = (sec['desc'] + ' ' + s).strip(); continue
        if s.startswith('☐'):
            q['opts'] += v2_split_opts(s); continue
        if re.match(r'^_+$', s):
            if q['opts']: q['blank_after'] = True
            continue
        q['notes'].append(s)
    close()
    for l in S:
        if re.match(r'^(Declaration|Respondent confirmation)\s*:', l.strip()):
            doc['declaration'] = l.split(':', 1)[1].strip(); break
        if re.match(r'^I confirm that', l.strip()):
            doc['declaration'] = l.strip(); break
    doc['question_count'] = expected - 1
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
        v2 = not any(isinstance(l, str) and SECRE.match(l.strip()) for l in lines)  # no "Section N –" headings
        doc = parse_v2(lines, f) if v2 else parse_lines(lines, f)
        json.dump(doc, open(os.path.join(outdir, base + '.json'), 'w'), ensure_ascii=False, indent=1)
        nq = sum(len(s['questions']) for s in doc['sections'])
        print(f"{base}: {doc['title']} | ref={doc['ref']} | {len(doc['sections'])} sections, {nq} questions")
