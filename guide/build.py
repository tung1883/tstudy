"""Assign every problem to one primary pattern and write the index files.
Usage: python build.py <data-dir>   (lc.json, cf.raw, ac.raw, acm.raw, cses.json; see README)"""
import collections, json, os, re, sys, unicodedata
from patterns import P, GROUPS
from overrides import LC as LC_FIX, IDEAS, CSES
DATA = sys.argv[1]
load = lambda f: json.load(open(os.path.join(DATA, f), encoding='utf8'))

def clean(s):  # drop symbol/emoji characters, keep letters of any language
    s = unicodedata.normalize('NFKC', s)
    s = s.replace('\u2019', "'").replace('\u2212', '-').replace('\u2013', '-')
    return ''.join(c for c in s if ord(c) < 128 or unicodedata.category(c)[0] in 'LNMZP').strip()

# Title rules: only phrases that name the technique regardless of tags.
TITLE = [(c, re.compile(r, re.I)) for c, r in [
    ('STATEDP', r'buy and sell stock'),
    ('PALIN', r'palindrom(e|ic) (substring|subsequence|partition)'),
    ('LIS', r'increasing subsequence'),
    ('STRDP', r'common subsequence|edit distance|supersequence|wildcard matching|regular expression'),
    ('KADANE', r'maximum (sum )?(absolute sum of any )?subarray$|maximum product subarray'),
    ('LCA', r'common ancestor|kth ancestor'),
    ('KNAP', r'coin change|knapsack|partition equal subset|target sum$'),
    ('INTERVALS', r'intervals|meeting room|my calendar|balloons to burst'),
    ('CYCLIC', r'missing positive|disappeared in an array|find the duplicate|set mismatch'),
]]

# Tag rules, most specific first. A rule fires when all listed tags are present.
TAGS = """
database=SQL shell=SHELL concurrency=CONC interactive=INTERACT
suffix-array=SUFFIX suffix-automaton=SUFFIX aho-corasick-algorithm=SUFFIX
digit-dp=DIGIT maximum-flow=FLOW flow-network=FLOW matching-graph=FLOW maximum-matching=FLOW minimum-cost-flow=FLOW
minimum-spanning-tree=MST strongly-connected-component=SCC biconnected-component=SCC
eulerian-circuit=EULER eulerian-path=EULER
design=DESIGN data-stream+design=DESIGN iterator=DESIGN
segment-tree=RANGE binary-indexed-tree=RANGE sqrt-decomposition=RANGE
string-matching=KMP rolling-hash=RHASH trie=TRIE
meet-in-the-middle=MITM
game-theory=GAME
monotonic-queue=MONOQ monotonic-stack=MONO sliding-window=WINDOW
bitmask+dynamic-programming=BITDP
binary-lifting=LCA lowest-common-ancestor=LCA
dp-on-trees=TREEDP tree+dynamic-programming=TREEDP
binary-search-tree=BST linked-list=LIST
topological-sort=TOPO shortest-path=DIJKSTRA union-find=DSU
tree=TREE binary-tree=TREE
graph=GRAPH breadth-first-search=GRAPH depth-first-search=GRAPH
backtracking=BACKTRACK
longest-common-subsequence=STRDP knapsack-problem=KNAP
dynamic-programming+matrix=DPGRID
dynamic-programming+string=STRDP
dynamic-programming=DP1D
binary-search+sorting=BSANS binary-search=BSEARCH
heap-priority-queue=HEAP quickselect=QSEL
floyds-cycle-finding-algorithm=FASTSLOW
greedy=GREEDY
two-pointers=TWOPTR prefix-sum=PREFIX
stack=STACK queue=SIM
bit-manipulation=BITS
number-theory=NUMTH combinatorics=COMB geometry=GEOM
divide-and-conquer=DNC
probability-and-statistics=PROB randomized=PROB rejection-sampling=PROB reservoir-sampling=PROB
linear-algebra=MATRIXPOW
ordered-set=BST
sorting=SORT counting=COUNT hash-table=HASH
matrix=MATRIX enumeration=BRUTE
simulation=SIM
string=STRING
math=MATH
array=SIM recursion=SIM
"""
TAGS = [(set(k.split('+')), v) for k, v in (x.split('=') for x in TAGS.split())]

def lc_code(p):
    n = p['questionFrontendId']; title = p['title']; tags = {t['slug'] for t in p['topicTags']}
    n = int(n) if n.isdigit() else n
    if n in LC_FIX: return LC_FIX[n]
    if 'database' in tags: return 'SQL'
    if not tags:
        if isinstance(n, int) and 2600 <= n < 2900: return 'JS'
    for c, r in TITLE:
        if r.search(title): return c
    for need, c in TAGS:
        if need <= tags:
            # binary search over a value range, not over the input
            if c == 'BSEARCH' and re.search(r'minimi[sz]e|maximi[sz]e|minimum (time|speed|capacity|days|number of days)', title, re.I): return 'BSANS'
            return c
    return None

# Codeforces tags are coarse, so the order runs from rare/specific to generic.
CF_RULES = """
interactive=INTERACT 2-sat=SCC flows=FLOW graph_matchings=FLOW string_suffix_structures=SUFFIX
fft=MATRIXPOW matrices=MATRIXPOW meet-in-the-middle=MITM chinese_remainder_theorem=NUMTH
expression_parsing=STRING games=GAME geometry=GEOM
ternary_search=TERNARY dsu+graphs=DSU shortest_paths=DIJKSTRA
trees+dp=TREEDP hashing+strings=RHASH trees=TREE
bitmasks+dp=BITDP probabilities=PROB
data_structures=RANGE dsu=DSU divide_and_conquer=DNC
dp+combinatorics=COMB dp=DP1D
graphs=GRAPH dfs_and_similar=GRAPH
binary_search=BSANS two_pointers=TWOPTR
combinatorics=COMB number_theory=NUMTH bitmasks=BITS
constructive_algorithms=CONSTRUCT greedy=GREEDY brute_force=BRUTE sortings=SORT
strings=STRING hashing=HASH math=MATH implementation=SIM schedules=GREEDY communication=INTERACT
"""
CF_RULES = [(set(x.replace('_', ' ') for x in k.split('+')), v) for k, v in (x.split('=') for x in CF_RULES.split())]
def cf_code(p):
    tags = set(p['tags'])
    return next((c for need, c in CF_RULES if need <= tags), None)

# AtCoder publishes no tags: titles that name a technique, plus the first two ABC slots.
AC_TITLE = [(c, re.compile(r, re.I)) for c, r in [
    ('INTERACT', r'interactive'), ('PALIN', r'palindrom'), ('STRDP', r'common subsequence'),
    ('LIS', r'increasing subsequence'), ('KNAP', r'knapsack|coin'), ('BITS', r'\bxor\b|\bor sum|\band sum'),
    ('NUMTH', r'\bprime|divisor|\bgcd\b|\blcm\b|multiple of|\bmod\b|remainder'),
    ('GAME', r'\bgame\b'), ('MST', r'spanning tree'), ('DIJKSTRA', r'shortest (path|route)'),
    ('TREE', r'\btrees?\b'), ('GRAPH', r'\bgraph|\bmaze\b|connected component'),
    ('MATRIX', r'rotat'), ('GRAPH', r'\bgrid\b'), ('INTERVALS', r'\bintervals?\b'),
    ('PROB', r'expected|probability|\bdice\b'), ('COMB', r'\bcount(ing)? |number of ways|permutation'),
    ('GEOM', r'triangle|rectangle|\bcircle|polygon|convex|distance'),
    ('BRACKET', r'parenthes|bracket'), ('PREFIX', r'range sum|subarray sum|cumulative'),
    ('RANGE', r'range .*quer'), ('SORT', r'\bsort'), ('STRING', r'\bstring|substring|character'),
]]
def ac_code(p):
    if re.match(r'abc\d+_(a|b|1|2)$', p['id']): return 'SIM'
    for c, r in AC_TITLE:
        if r.search(p['title']): return 'STACK' if c == 'BRACKET' else c
    return None

CSES_SEC = {'Introductory Problems': 'SIM', 'Sorting and Searching': 'SORT', 'Dynamic Programming': 'DP1D',
    'Graph Algorithms': 'GRAPH', 'Range Queries': 'RANGE', 'Tree Algorithms': 'TREE', 'Mathematics': 'NUMTH',
    'String Algorithms': 'STRING', 'Geometry': 'GEOM', 'Advanced Techniques': None, 'Sliding Window Problems': 'WINDOW',
    'Interactive Problems': 'INTERACT', 'Bitwise Operations': 'BITS', 'Construction Problems': 'CONSTRUCT',
    'Advanced Graph Problems': 'GRAPH', 'Counting Problems': 'COMB', 'Additional Problems I': None, 'Additional Problems II': None}

def key(code): return code if code else 'UNCAT'
def write(site, header, rows):
    """rows: (code, label)"""
    by = collections.defaultdict(list)
    for c, l in rows: by[key(c)].append(l)
    order = [c for _, cs in GROUPS for c in cs if c in by]
    out = ['# %s' % site, '', header, '', 'Total: %d problems.' % len(rows), '', '| Pattern | Problems |', '|---|---|']
    out += ['| [%s](#%s) %s | %d |' % (c, c.lower(), P[c]['name'], len(by[c])) for c in order]
    if 'UNCAT' in by: out.append('| [UNCAT](#uncat) Uncategorized | %d |' % len(by['UNCAT']))
    for c in order + (['UNCAT'] if 'UNCAT' in by else []):
        out += ['', '## %s' % c, '']
        out.append('**%s.** Key idea: %s.' % (P[c]['name'], P[c]['idea'].rstrip('.')) if c in P else '**Uncategorized.**')
        out.append('')
        out += by[c]
    open('index/%s.md' % site.lower(), 'w', encoding='utf8', newline='\n').write('\n'.join(out) + '\n')
    return len(rows), len(by.get('UNCAT', []))

stats = {}
lc = load('lc.json')
lc.sort(key=lambda p: (not p['questionFrontendId'].isdigit(), int(p['questionFrontendId']) if p['questionFrontendId'].isdigit() else 0))
rows = []
for p in lc:
    n = p['questionFrontendId']; c = lc_code(p)
    label = '- %s. [%s](https://leetcode.com/problems/%s/) (%s%s)' % (n, clean(p['title']), p['titleSlug'], p['difficulty'][0], ', premium' if p['isPaidOnly'] else '')
    k = int(n) if n.isdigit() else n
    if k in IDEAS: label += ' - ' + IDEAS[k]
    elif not c: label += ' - no key idea written yet'
    rows.append((c, label))
stats['LeetCode'] = write('LeetCode', 'E/M/H = difficulty. Assigned from official topic tags, title rules and hand overrides.', rows)

cf = load('cf.raw')['result']['problems']
rows = []
for p in sorted(cf, key=lambda p: (p.get('rating', 9999), p['contestId'], p['index'])):
    c = cf_code(p); i = '%d%s' % (p['contestId'], p['index'])
    label = '- %s [%s](https://codeforces.com/problemset/problem/%d/%s) (%s)' % (i, clean(p['name']).replace('[', '(').replace(']', ')'), p['contestId'], p['index'], p.get('rating', '?'))
    if not c: label += ' - no tags published; read the statement'
    rows.append((c, label))
stats['Codeforces'] = write('Codeforces', 'Sorted by rating inside each pattern. Assigned from official tags only, so treat it as a first guess: many problems mix several ideas.', rows)

models = load('acm.raw')
rows = []
diff = lambda p: models.get(p['id'], {}).get('difficulty')
for p in sorted(load('ac.raw'), key=lambda p: (diff(p) is None, diff(p) or 0, p['id'])):
    c = ac_code(p); d = diff(p)
    rows.append((c, '- %s [%s](https://atcoder.jp/contests/%s/tasks/%s) (%s)' % (p['id'], clean(p.get('name') or p['title']).replace('[', '(').replace(']', ')'), p['contest_id'], p['id'], '?' if d is None else round(d))))
stats['AtCoder'] = write('AtCoder', 'Sorted by estimated difficulty (kenkoooo). AtCoder publishes no topic tags: these are guesses from titles (and ABC A/B position). Uncategorized here means "not classified", not "has no pattern".', rows)

rows = []
for i, name, sec in load('cses.json'):
    c = CSES_SEC.get(sec)
    for cc, r in TITLE + AC_TITLE:
        if cc not in ('BRACKET', 'GRAPH', 'TREE', 'STRING', 'SORT', 'COMB', 'GEOM') and sec not in ('Range Queries', 'Geometry') and r.search(name): c = cc; break
    label = '- %s [%s](https://cses.fi/problemset/task/%s) (%s)' % (i, clean(name), i, sec)
    if i in CSES: c = CSES[i][0]; label += ' - ' + CSES[i][1]
    elif not c: label += ' - no key idea written yet'
    rows.append((c, label))
stats['CSES'] = write('CSES', 'Assigned from the CSES section, refined by title.', rows)

doc = ['# Patterns and key ideas', '', 'Generated from patterns.py. Numbers are LeetCode problems.', '']
for g, cs in GROUPS:
    doc += ['## ' + g, '']
    for c in cs:
        v = P[c]
        doc += ['### %s - %s' % (c, v['name']), '', '- Spot it: %s' % v['sig'], '- Key idea: %s' % v['idea'], '- Cost: %s' % v['cost'],
                '- Practise: %s' % ', '.join(map(str, v['ex'])), '']
open('patterns.md', 'w', encoding='utf8', newline='\n').write('\n'.join(doc))
print(stats)
