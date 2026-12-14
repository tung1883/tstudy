"""Build the guide (one self-contained page) from web/ and index/. Run after build.py.

  python build-guide.py          guide.html, safe to publish
  python build-guide.py --full   guide-local.html (git-ignored): adds the course module text from
                                 ../course and links to your books. Put the book folder's path
                                 in local-books.txt next to this file.
"""
import base64, json, pathlib, re, sys, unicodedata
root = pathlib.Path(__file__).parent
sys.path.insert(0, str(root)); sys.dont_write_bytecode = True
from patterns import P, GROUPS
read = lambda f: (root / f).read_text(encoding='utf8')

ROW = re.compile(r'^- (\S+) \[(.*)\]\((\S+)\) \((.*?)\)(?: - (.*))?$')
PREFIX = {'LeetCode': 'https://leetcode.com/problems/', 'Codeforces': 'https://codeforces.com/problemset/problem/',
          'AtCoder': 'https://atcoder.jp/contests/', 'CSES': 'https://cses.fi/problemset/task/'}
problems, totals, lc = {}, {}, {}
for site, prefix in PREFIX.items():
    by, code, n = {}, None, 0
    for line in read('index/%s.md' % site.lower()).split('\n'):
        if line.startswith('## '):
            code = line[3:]
        elif code and line.startswith('- '):
            m = ROW.match(line)
            assert m, line
            pid, title, url, meta, idea = m.groups()
            if idea and idea.startswith(('no key idea', 'no tags')):
                idea = None
            row = [pid.rstrip('.') if site == 'LeetCode' else pid, title, url[len(prefix):].rstrip('/'), meta]
            if idea:
                row.append(idea)
            by.setdefault(code, []).append(row)
            n += 1
            if site == 'LeetCode':
                lc[row[0]] = row
    problems[site], totals[site] = by, n

pats = {c: dict(name=P[c]['name'], sig=P[c]['sig'], idea=P[c]['idea'], cost=P[c]['cost'], group=g, ex=P[c]['ex'])
        for g, cs in GROUPS for c in cs}
examples = {n: lc[str(n)] for v in P.values() for n in v['ex']}
# lesson list of the simplebank course, one entry per README section
sections, current = [], None
for line in read('web/simplebank.md').split('\n'):
    head = re.match(r'### Section \d+: (.*)|## (Frontend crash course).*', line)
    lesson = re.match(r'- Lecture #(\d+): \[(.*?)\]\((https://[^)]+)\)', line)
    if head:
        current = dict(title=re.sub(r'\s*\[.*?\]', '', head.group(1) or head.group(2)), lessons=[])
        sections.append(current)
    elif lesson and current:
        current['lessons'].append([int(lesson[1]), lesson[2], lesson[3]])
# course modules and the books each track lists, matched against the files on this machine
FULL = '--full' in sys.argv
shelf = root / 'local-books.txt'
BOOKS = pathlib.Path(shelf.read_text(encoding='utf8').strip()) if FULL and shelf.exists() else None
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
pdfs = [(norm(p.stem), p) for p in BOOKS.rglob('*') if p.suffix.lower() in ('.pdf', '.epub')] if BOOKS and BOOKS.exists() else []
def book(title):
    want = norm(title)
    hits = [p for n, p in pdfs if len(n) > 5 and (want in n or n in want)]
    return min(hits, key=lambda p: abs(len(norm(p.stem)) - len(want))).as_uri() if hits else None
course = {}
for readme in sorted((root / '../course').glob('0*/README.md')) if FULL else []:
    text = readme.read_text(encoding='utf8')
    mods = {m[1]: [m[2].strip(), m[3].strip()] for m in re.finditer(r'^### (M\d+)\W+(.*?)\n(.*?)(?=^##|\Z)', text, re.M | re.S)}
    lib = re.search(r'^## Library.*?\n(.*?)(?=^## )', text, re.M | re.S)
    books, seen = [], set()
    for title in re.findall(r'\*\*(.+?)\*\*', lib[1] if lib else ''):
        uri = book(title)
        if uri and uri not in seen:
            seen.add(uri)
            books.append([title, uri])
    course[readme.parent.name] = dict(modules=mods, books=books)
print('course modules', sum(len(c['modules']) for c in course.values()), 'books linked', sum(len(c['books']) for c in course.values()))
from templates import T
data = json.dumps(dict(course=course, code={c: v[:2] for c, v in T.items()}, path=sections, patterns=pats, groups=GROUPS, problems=problems, totals=totals, lc=examples),
                  separators=(',', ':')).replace('</', '<\\/')
js = '\n'.join(read('web/%s.js' % f) for f in ['anims', 'anims2', 'icons', 'tree', 'tracks', 'theory', 'advanced', 'design', 'ctf', 'devops', 'net', 'linux', 'low', 'db', 'depth', 'course', 'links', 'app'])
font = base64.b64encode((root / 'web/nunito-latin.woff2').read_bytes()).decode()
out = read('web/template.html')
for mark, text in [('/*CSS*/', read('web/app.css')), ('/*FONT*/', font), ('/*JS*/', js), ('/*DATA*/null', data)]:
    out = out.replace(mark, text, 1)
(root / ('guide-local.html' if FULL else 'guide.html')).write_text(out, encoding='utf8', newline='\n')
print(totals, len(out) // 1024, 'KB', 'symbol chars:',
      {ch for ch in js + read('web/app.css') if ord(ch) > 127 and unicodedata.category(ch)[0] == 'S'})
