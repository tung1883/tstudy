"""Code template for every algorithm card, each with a test. Run this file to check them all."""
import shutil, subprocess, sqlite3, sys, textwrap

T = {}  # code -> (language, template, test)
def t(code, src, test, lang='python'):
    T[code] = (lang, textwrap.dedent(src).strip('\n'), test)

t('HASH', '''
def two_sum(a, target):
    seen = {}                      # value -> index
    for i, x in enumerate(a):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
''', 'two_sum([2,7,11,15], 9) == [0,1]')
t('COUNT', '''
from collections import Counter
def is_anagram(a, b):
    return Counter(a) == Counter(b)
''', "is_anagram('listen','silent') and not is_anagram('a','b')")
t('PREFIX', '''
def subarrays_with_sum(a, k):
    seen = {0: 1}                  # prefix sum -> how many times
    total = found = 0
    for x in a:
        total += x
        found += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return found
''', 'subarrays_with_sum([1,1,1], 2) == 2')
t('KADANE', '''
def max_subarray(a):
    best = cur = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)      # restart or extend
        best = max(best, cur)
    return best
''', 'max_subarray([-2,1,-3,4,-1,2,1,-5,4]) == 6 and max_subarray([-3,-1]) == -1')
t('TWOPTR', '''
def pair_in_sorted(a, target):
    l, r = 0, len(a) - 1
    while l < r:
        s = a[l] + a[r]
        if s == target:
            return l, r
        if s < target:
            l += 1
        else:
            r -= 1
''', 'pair_in_sorted([1,3,4,6,8], 10) == (2,3)')
t('WINDOW', '''
def longest_unique(s):
    last, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1    # shrink past the repeat
        last[ch] = right
        best = max(best, right - left + 1)
    return best
''', "longest_unique('abcabcbb') == 3")
t('CYCLIC', '''
def first_missing_positive(a):
    n = len(a)
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            j = a[i] - 1
            a[i], a[j] = a[j], a[i]
    return next((i + 1 for i, x in enumerate(a) if x != i + 1), n + 1)
''', 'first_missing_positive([3,4,-1,1]) == 2')
t('MATRIX', '''
def rotate_clockwise(m):
    m.reverse()                    # flip rows, then transpose
    for i in range(len(m)):
        for j in range(i):
            m[i][j], m[j][i] = m[j][i], m[i][j]
    return m
''', 'rotate_clockwise([[1,2],[3,4]]) == [[3,1],[4,2]]')
t('SIM', '''
def is_bounded(commands):
    x = y = 0
    dx, dy = 0, 1
    for c in commands:
        if c == 'G':
            x, y = x + dx, y + dy
        elif c == 'L':
            dx, dy = -dy, dx
        else:
            dx, dy = dy, -dx
    return (x, y) == (0, 0) or (dx, dy) != (0, 1)
''', "is_bounded('GGLLGG') and not is_bounded('GG')")
t('STRING', '''
def atoi(s):
    i, sign, value = 0, 1, 0
    while i < len(s) and s[i] == ' ':
        i += 1
    if i < len(s) and s[i] in '+-':
        sign = -1 if s[i] == '-' else 1
        i += 1
    while i < len(s) and s[i].isdigit():
        value = value * 10 + int(s[i])
        i += 1
    return max(-2**31, min(2**31 - 1, sign * value))
''', "atoi('  -42 km') == -42")
t('KMP', '''
def find_all(text, pat):
    fail = [0] * len(pat)
    k = 0
    for i in range(1, len(pat)):
        while k and pat[i] != pat[k]:
            k = fail[k - 1]
        k += pat[i] == pat[k]
        fail[i] = k
    out, k = [], 0
    for i, ch in enumerate(text):
        while k and ch != pat[k]:
            k = fail[k - 1]
        k += ch == pat[k]
        if k == len(pat):
            out.append(i - k + 1)
            k = fail[k - 1]
    return out
''', "find_all('ababcababd','ababd') == [5] and find_all('aaaa','aa') == [0,1,2]")
t('RHASH', '''
M, B = (1 << 61) - 1, 131911
def prefix_hash(s):
    h, p = [0], [1]
    for ch in s:
        h.append((h[-1] * B + ord(ch)) % M)
        p.append(p[-1] * B % M)
    return lambda l, r: (h[r] - h[l] * p[r - l]) % M   # hash of s[l:r]
''', "(lambda g: g(0,3) == g(3,6) and g(0,3) != g(1,4))(prefix_hash('abcabc'))")
t('TRIE', '''
class Trie:
    def __init__(self):
        self.root = {}
    def add(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node['$'] = True
    def has_prefix(self, p):
        node = self.root
        for ch in p:
            if ch not in node:
                return False
            node = node[ch]
        return True
''', "(lambda x: (x.add('cat'), x.has_prefix('ca') and not x.has_prefix('cb'))[1])(Trie())")
t('SUFFIX', '''
def suffix_array(s):               # prefix doubling, O(n log^2 n)
    n = len(s)
    rank = [ord(c) for c in s]
    sa, k = list(range(n)), 1
    while True:
        key = lambda i: (rank[i], rank[i + k] if i + k < n else -1)
        sa.sort(key=key)
        new = [0] * n
        for a, b in zip(sa, sa[1:]):
            new[b] = new[a] + (key(a) < key(b))
        rank, k = new, k * 2
        if rank[sa[-1]] == n - 1:
            return sa
''', "suffix_array('banana') == [5,3,1,0,4,2]")
t('PALIN', '''
def longest_palindrome(s):
    best = ''
    for c in range(2 * len(s) - 1):
        l, r = c // 2, (c + 1) // 2
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l, r = l - 1, r + 1
        if r - l - 1 > len(best):
            best = s[l + 1:r]
    return best
''', "longest_palindrome('cbbd') == 'bb' and longest_palindrome('abacabb') == 'abacaba'[:7] or longest_palindrome('abacabb') == 'bacab'")
t('SORT', '''
def closest_pair_gap(a):
    a = sorted(a)
    return min(y - x for x, y in zip(a, a[1:]))
''', 'closest_pair_gap([9,4,12,6,1]) == 2')
t('BSEARCH', '''
def lower_bound(a, x):             # first index with a[i] >= x
    lo, hi = -1, len(a)            # a[lo] < x <= a[hi]
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if a[mid] >= x:
            hi = mid
        else:
            lo = mid
    return hi
''', 'lower_bound([1,3,3,5], 3) == 1 and lower_bound([1], 9) == 1')
t('BSANS', '''
def min_speed(piles, hours):
    def ok(k):
        return sum((p + k - 1) // k for p in piles) <= hours
    lo, hi = 0, max(piles)         # lo fails, hi works
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid
        else:
            lo = mid
    return hi
''', 'min_speed([3,6,7,11], 8) == 4')
t('TERNARY', '''
def argmin_unimodal(f, lo, hi):    # integers
    while hi - lo > 2:
        m1 = lo + (hi - lo) // 3
        m2 = hi - (hi - lo) // 3
        if f(m1) < f(m2):
            hi = m2
        else:
            lo = m1
    return min(range(lo, hi + 1), key=f)
''', 'argmin_unimodal(lambda x: (x-7)**2, 0, 100) == 7')
t('QSEL', '''
import random
def kth_smallest(a, k):            # k is 0-based, expected O(n)
    pivot = random.choice(a)
    less = [x for x in a if x < pivot]
    equal = [x for x in a if x == pivot]
    if k < len(less):
        return kth_smallest(less, k)
    if k < len(less) + len(equal):
        return pivot
    return kth_smallest([x for x in a if x > pivot], k - len(less) - len(equal))
''', 'kth_smallest([7,2,9,4,8,1,6], 4) == 7')
t('DNC', '''
def count_inversions(a):
    if len(a) < 2:
        return a, 0
    m = len(a) // 2
    left, x = count_inversions(a[:m])
    right, y = count_inversions(a[m:])
    out, i, inv = [], 0, x + y
    for v in right:
        while i < len(left) and left[i] <= v:
            out.append(left[i])
            i += 1
        inv += len(left) - i       # all remaining left values are bigger
        out.append(v)
    return out + left[i:], inv
''', 'count_inversions([2,4,1,3,5])[1] == 3')
t('MITM', '''
from bisect import bisect_right
def best_subset_sum(a, limit):
    def sums(items):
        s = [0]
        for x in items:
            s += [v + x for v in s]
        return s
    left, right = sums(a[::2]), sorted(sums(a[1::2]))
    best = 0
    for v in left:
        i = bisect_right(right, limit - v)
        if i:
            best = max(best, v + right[i - 1])
    return best
''', 'best_subset_sum([3,34,4,12,5,2], 9) == 9')
t('STACK', '''
def balanced(s):
    stack, pair = [], {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        elif not stack or stack.pop() != pair[ch]:
            return False
    return not stack
''', "balanced('{[()()]}') and not balanced('(]')")
t('MONO', '''
def days_until_warmer(t):
    ans, stack = [0] * len(t), []  # indices, temperatures decreasing
    for i, x in enumerate(t):
        while stack and t[stack[-1]] < x:
            j = stack.pop()
            ans[j] = i - j
        stack.append(i)
    return ans
''', 'days_until_warmer([73,74,75,71,69,72,76,73]) == [1,1,4,2,1,1,0,0]')
t('MONOQ', '''
from collections import deque
def window_max(a, k):
    q, out = deque(), []
    for i, x in enumerate(a):
        if q and q[0] <= i - k:
            q.popleft()
        while q and a[q[-1]] <= x:
            q.pop()
        q.append(i)
        if i >= k - 1:
            out.append(a[q[0]])
    return out
''', 'window_max([1,3,-1,-3,5,3,6,7], 3) == [3,3,5,5,6,7]')
t('HEAP', '''
import heapq
def kth_largest(stream, k):
    h = []
    for x in stream:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)       # drop the smallest
    return h[0]
''', 'kth_largest([5,2,9,1,7,6,8], 3) == 7')
t('LIST', '''
class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt

def reverse(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev
''', 'reverse(Node(1,Node(2,Node(3)))).val == 3')
t('FASTSLOW', '''
def find_duplicate(a):             # values 1..n in n+1 slots
    slow = fast = a[0]
    while True:
        slow, fast = a[slow], a[a[fast]]
        if slow == fast:
            break
    slow = a[0]
    while slow != fast:
        slow, fast = a[slow], a[fast]
    return slow
''', 'find_duplicate([1,3,4,2,2]) == 2')
t('TREE', '''
def height(tree, node, parent=None):   # tree: adjacency lists
    return 1 + max((height(tree, c, node) for c in tree[node] if c != parent), default=0)
''', 'height({0:[1,2],1:[0,3],2:[0],3:[1]}, 0) == 3')
t('BST', '''
from bisect import bisect_left, insort
class SortedSet:                   # small inputs: insert is O(n)
    def __init__(self):
        self.a = []
    def add(self, x):
        i = bisect_left(self.a, x)
        if i == len(self.a) or self.a[i] != x:
            insort(self.a, x)
    def ceiling(self, x):
        i = bisect_left(self.a, x)
        return self.a[i] if i < len(self.a) else None
''', '(lambda s: (s.add(5), s.add(2), s.add(9), s.ceiling(3) == 5 and s.ceiling(10) is None)[-1])(SortedSet())')
t('TREEDP', '''
def rob_tree(tree, val, u=0, parent=-1):   # returns (take u, skip u)
    take, skip = val[u], 0
    for c in tree[u]:
        if c != parent:
            t, s = rob_tree(tree, val, c, u)
            take += s
            skip += max(t, s)
    return take, skip
''', 'max(rob_tree({0:[1,2],1:[0],2:[0]}, [3,4,5])) == 9')
t('LCA', '''
def build(parent):                 # parent[root] == root
    up = [parent]
    for _ in range(len(parent).bit_length()):
        up.append([up[-1][p] for p in up[-1]])
    return up

def lca(up, depth, u, v):
    if depth[u] < depth[v]:
        u, v = v, u
    for k in range(len(up)):
        if (depth[u] - depth[v]) >> k & 1:
            u = up[k][u]
    if u == v:
        return u
    for k in reversed(range(len(up))):
        if up[k][u] != up[k][v]:
            u, v = up[k][u], up[k][v]
    return up[0][u]
''', 'lca(build([0,0,0,1,1,2,4]), [0,1,1,2,2,2,3], 6, 3) == 1')
t('GRAPH', '''
from collections import deque
def shortest_steps(grid, start, goal):
    q, dist = deque([start]), {start: 0}
    while q:
        r, c = q.popleft()
        for y, x in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
            if 0 <= y < len(grid) and 0 <= x < len(grid[0]) and grid[y][x] != '#' and (y, x) not in dist:
                dist[y, x] = dist[r, c] + 1
                q.append((y, x))
    return dist.get(goal, -1)
''', "shortest_steps(['..#','.##','...'], (0,0), (2,2)) == 4")
t('TOPO', '''
def topo_order(n, edges):
    out = [[] for _ in range(n)]
    indeg = [0] * n
    for a, b in edges:
        out[a].append(b)
        indeg[b] += 1
    order = [i for i in range(n) if not indeg[i]]
    for u in order:                # the list grows while we scan it
        for v in out[u]:
            indeg[v] -= 1
            if not indeg[v]:
                order.append(v)
    return order if len(order) == n else None   # None: cycle
''', 'topo_order(3, [(0,1),(1,2)]) == [0,1,2] and topo_order(2, [(0,1),(1,0)]) is None')
t('DSU', '''
class DSU:
    def __init__(self, n):
        self.p, self.size = list(range(n)), [1] * n
    def find(self, x):
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]      # path halving
            x = self.p[x]
        return x
    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.p[b] = a
        self.size[a] += self.size[b]
        return True
''', '(lambda d: d.union(0,1) and d.union(1,2) and not d.union(0,2))(DSU(3))')
t('DIJKSTRA', '''
import heapq
def dijkstra(graph, src):          # graph[u] = [(v, weight), ...]
    dist, pq = {src: 0}, [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue               # stale entry
        for v, w in graph.get(u, []):
            if d + w < dist.get(v, float('inf')):
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))
    return dist
''', 'dijkstra({0:[(1,4),(2,1)], 2:[(1,2)]}, 0)[1] == 3')
t('MST', '''
def kruskal(n, edges):             # edges: (weight, a, b)
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = x = p[p[x]]
        return x
    total = 0
    for w, a, b in sorted(edges):
        ra, rb = find(a), find(b)
        if ra != rb:
            p[ra] = rb
            total += w
    return total
''', 'kruskal(3, [(1,0,1),(2,1,2),(9,0,2)]) == 3')
t('SCC', '''
def scc(n, out):                   # Kosaraju, iterative
    seen, order = [False] * n, []
    rev = [[] for _ in range(n)]
    for u in range(n):
        for v in out[u]:
            rev[v].append(u)
    for s in range(n):
        if seen[s]:
            continue
        seen[s] = True
        stack = [(s, iter(out[s]))]
        while stack:
            u, it = stack[-1]
            v = next((v for v in it if not seen[v]), None)
            if v is None:
                stack.pop()
                order.append(u)
            else:
                seen[v] = True
                stack.append((v, iter(out[v])))
    comp = [-1] * n
    c = 0
    for s in reversed(order):
        if comp[s] < 0:
            todo = [s]
            comp[s] = c
            while todo:
                for v in rev[todo.pop()]:
                    if comp[v] < 0:
                        comp[v] = c
                        todo.append(v)
            c += 1
    return comp
''', '(lambda c: c[0]==c[1]==c[2] != c[3])(scc(4, [[1],[2],[0,3],[]]))')
t('EULER', '''
def euler_circuit(adj, start):     # undirected, all degrees even
    adj = {u: list(vs) for u, vs in adj.items()}
    stack, path = [start], []
    while stack:
        u = stack[-1]
        if adj[u]:
            v = adj[u].pop()
            adj[v].remove(u)
            stack.append(v)
        else:
            path.append(stack.pop())
    return path
''', 'len(euler_circuit({0:[1,2],1:[0,2],2:[0,1]}, 0)) == 4')
t('FLOW', '''
def max_matching(adj, right_count):    # augmenting paths
    owner = [-1] * right_count
    def assign(u, seen):
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                if owner[v] < 0 or assign(owner[v], seen):
                    owner[v] = u
                    return True
        return False
    return sum(assign(u, set()) for u in range(len(adj)))
''', 'max_matching([[0,1],[0],[0,2]], 3) == 3')
t('BACKTRACK', '''
def permutations(items):
    out, path, used = [], [], [False] * len(items)
    def go():
        if len(path) == len(items):
            out.append(path[:])
            return
        for i, x in enumerate(items):
            if not used[i]:
                used[i] = True
                path.append(x)       # choose
                go()                 # explore
                path.pop()           # undo
                used[i] = False
    go()
    return out
''', 'len(permutations([1,2,3])) == 6')
t('BRUTE', '''
def can_make(total, a=5, b=3):     # fix one variable, solve the other
    return any((total - a * i) % b == 0 for i in range(total // a + 1))
''', 'can_make(17) and not can_make(7)')
t('DP1D', '''
def rob(a):
    prev = cur = 0                 # best up to i-2 and i-1
    for x in a:
        prev, cur = cur, max(cur, prev + x)
    return cur
''', 'rob([2,7,9,3,1]) == 12')
t('DPGRID', '''
def min_path(grid):
    row = [float('inf')] * len(grid[0])
    row[0] = 0
    for line in grid:
        for c, x in enumerate(line):
            row[c] = x + (min(row[c], row[c - 1]) if c else row[c])
    return row[-1]
''', 'min_path([[1,3,1],[1,5,1],[4,2,1]]) == 7')
t('KNAP', '''
def fewest_coins(coins, amount):
    dp = [0] + [float('inf')] * amount
    for c in coins:                      # unlimited use: capacity goes up
        for s in range(c, amount + 1):
            dp[s] = min(dp[s], dp[s - c] + 1)
    return dp[amount]

def knapsack01(items, cap):              # items: (weight, value)
    dp = [0] * (cap + 1)
    for w, v in items:                   # each once: capacity goes down
        for s in range(cap, w - 1, -1):
            dp[s] = max(dp[s], dp[s - w] + v)
    return dp[cap]
''', 'fewest_coins([1,3,4], 6) == 2 and knapsack01([(2,3),(3,4),(4,5)], 5) == 7')
t('LIS', '''
from bisect import bisect_left
def lis_length(a):
    tails = []                     # tails[k]: smallest end of a run of k+1
    for x in a:
        i = bisect_left(tails, x)
        tails[i:i + 1] = [x]
    return len(tails)
''', 'lis_length([10,9,2,5,3,7,101,18]) == 4')
t('STRDP', '''
def edit_distance(a, b):
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        diag, row[0] = row[0], i
        for j, y in enumerate(b, 1):
            diag, row[j] = row[j], min(row[j] + 1, row[j-1] + 1, diag + (x != y))
    return row[-1]
''', "edit_distance('horse','ros') == 3")
t('INTERVAL', '''
from functools import lru_cache
def merge_cost(piles):
    pre = [0]
    for x in piles:
        pre.append(pre[-1] + x)
    @lru_cache(None)
    def best(l, r):
        if l == r:
            return 0
        return pre[r+1] - pre[l] + min(best(l, k) + best(k+1, r) for k in range(l, r))
    return best(0, len(piles) - 1)
''', 'merge_cost([1,3,5,2]) == 22')
t('STATEDP', '''
def max_profit_cooldown(prices):
    hold, sold, rest = float('-inf'), float('-inf'), 0
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)
''', 'max_profit_cooldown([1,2,3,0,2]) == 3')
t('BITDP', '''
def assign_cost(cost):             # worker i = number of jobs already taken
    n = len(cost)
    dp = [float('inf')] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        i = bin(mask).count('1')
        for j in range(n):
            if not mask >> j & 1:
                m = mask | 1 << j
                dp[m] = min(dp[m], dp[mask] + cost[i][j])
    return dp[-1]
''', 'assign_cost([[9,2,7],[6,4,3],[5,8,1]]) == 9')
t('DIGIT', '''
from functools import lru_cache
def count_without_4(n):            # numbers in [0, n] with no digit 4
    s = str(n)
    @lru_cache(None)
    def go(i, tight):
        if i == len(s):
            return 1
        top = int(s[i]) if tight else 9
        return sum(go(i + 1, tight and d == top) for d in range(top + 1) if d != 4)
    return go(0, True)
''', 'count_without_4(352) == sum("4" not in str(i) for i in range(353))')
t('DPOPT', '''
from collections import deque
def max_jump_sum(a, k):            # dp[i] = a[i] + max(dp[i-k..i-1])
    dp, q = [a[0]], deque([0])
    for i in range(1, len(a)):
        if q[0] < i - k:
            q.popleft()
        dp.append(a[i] + dp[q[0]])
        while q and dp[q[-1]] <= dp[i]:
            q.pop()
        q.append(i)
    return dp[-1]
''', 'max_jump_sum([1,-1,-2,4,-7,3], 2) == 7')
t('GREEDY', '''
def max_meetings(intervals):
    end, count = float('-inf'), 0
    for l, r in sorted(intervals, key=lambda x: x[1]):   # earliest end first
        if l >= end:
            end, count = r, count + 1
    return count
''', 'max_meetings([(1,4),(3,5),(0,6),(5,7),(8,11)]) == 3')
t('INTERVALS', '''
def merge(intervals):
    out = []
    for l, r in sorted(intervals):
        if out and l <= out[-1][1]:
            out[-1][1] = max(out[-1][1], r)
        else:
            out.append([l, r])
    return out
''', 'merge([(8,10),(1,3),(2,6)]) == [[1,6],[8,10]]')
t('CONSTRUCT', '''
def distinct_differences(n):       # permutation with n-1 distinct gaps
    lo, hi, out = 1, n, []
    while lo <= hi:
        out.append(lo)
        lo += 1
        if lo <= hi:
            out.append(hi)
            hi -= 1
    return out
''', '(lambda p: len({abs(a-b) for a,b in zip(p,p[1:])}) == 6 and sorted(p) == list(range(1,8)))(distinct_differences(7))')
t('BITS', '''
def single_number(a):              # every other value appears twice
    acc = 0
    for x in a:
        acc ^= x
    return acc

def submasks(mask):
    s = mask
    while s:
        yield s
        s = (s - 1) & mask
''', 'single_number([5,3,5,7,3]) == 7 and list(submasks(5)) == [5,4,1]')
t('NUMTH', '''
def sieve(n):
    prime = [True] * (n + 1)
    prime[0:2] = [False, False]
    for p in range(2, int(n**0.5) + 1):
        if prime[p]:
            prime[p*p::p] = [False] * len(prime[p*p::p])
    return [i for i, ok in enumerate(prime) if ok]

def inverse(a, m=10**9 + 7):       # m prime (Fermat)
    return pow(a, m - 2, m)
''', 'sieve(30) == [2,3,5,7,11,13,17,19,23,29] and inverse(3) * 3 % (10**9+7) == 1')
t('COMB', '''
M = 10**9 + 7
def binomials(n):
    f = [1] * (n + 1)
    for i in range(1, n + 1):
        f[i] = f[i-1] * i % M
    inv = [pow(x, M - 2, M) for x in f]
    return lambda n, k: f[n] * inv[k] % M * inv[n-k] % M if 0 <= k <= n else 0
''', 'binomials(10)(5, 2) == 10')
t('PROB', '''
import random
def reservoir(stream):             # uniform item, unknown length
    kept = None
    for i, x in enumerate(stream, 1):
        if random.randrange(i) == 0:
            kept = x
    return kept
''', "reservoir('a') == 'a' and reservoir('abc') in 'abc'")
t('GAME', '''
from functools import lru_cache
@lru_cache(None)
def grundy(n, moves=(1, 2, 3)):
    seen = {grundy(n - m, moves) for m in moves if m <= n}
    g = 0
    while g in seen:
        g += 1
    return g                       # 0 means the player to move loses
''', 'grundy(10) == 2 and grundy(8) == 0')
t('GEOM', '''
def cross(o, a, b):
    return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])

def convex_hull(points):           # monotone chain
    pts = sorted(set(points))
    def half(seq):
        h = []
        for p in seq:
            while len(h) > 1 and cross(h[-2], h[-1], p) <= 0:
                h.pop()
            h.append(p)
        return h[:-1]
    return half(pts) + half(pts[::-1])
''', 'len(convex_hull([(0,0),(2,0),(2,2),(0,2),(1,1)])) == 4')
t('MATH', '''
from math import isqrt
def bulbs_on(n):                   # found by brute force: perfect squares
    return isqrt(n)

def brute(n):
    return sum(sum(b % d == 0 for d in range(1, b+1)) % 2 for b in range(1, n+1))
''', 'all(bulbs_on(n) == brute(n) for n in range(1, 40))')
t('MATRIXPOW', '''
M = 10**9 + 7
def mul(a, b):
    return [[sum(x*y for x, y in zip(r, c)) % M for c in zip(*b)] for r in a]

def fib(n):
    res, base = [[1, 0], [0, 1]], [[1, 1], [1, 0]]
    while n:
        if n & 1:
            res = mul(res, base)
        base = mul(base, base)
        n >>= 1
    return res[0][1]
''', 'fib(10) == 55')
t('RANGE', '''
class Fenwick:                     # point add, prefix sum, both O(log n)
    def __init__(self, n):
        self.t = [0] * (n + 1)
    def add(self, i, v):           # 0-based index
        i += 1
        while i < len(self.t):
            self.t[i] += v
            i += i & -i
    def sum(self, r):              # sum of [0, r)
        s = 0
        while r:
            s += self.t[r]
            r &= r - 1
        return s
''', '(lambda f: (f.add(0,2), f.add(3,5), f.add(0,1), f.sum(1) == 3 and f.sum(4) == 8)[-1])(Fenwick(5))')
t('DESIGN', '''
from collections import OrderedDict
class LRU:
    def __init__(self, cap):
        self.cap, self.d = cap, OrderedDict()
    def get(self, k):
        if k not in self.d:
            return -1
        self.d.move_to_end(k)
        return self.d[k]
    def put(self, k, v):
        self.d[k] = v
        self.d.move_to_end(k)
        if len(self.d) > self.cap:
            self.d.popitem(last=False)
''', '(lambda c: (c.put(1,1), c.put(2,2), c.get(1), c.put(3,3), c.get(2) == -1 and c.get(1) == 1)[-1])(LRU(2))')
t('INTERACT', '''
def guess(ask, lo, hi):            # ask(x) -> -1 too low, 1 too high, 0 correct
    while True:
        mid = (lo + hi) // 2
        r = ask(mid)               # real judges: print, then flush
        if r == 0:
            return mid
        if r < 0:
            lo = mid + 1
        else:
            hi = mid - 1
''', 'guess(lambda x: (x > 11) - (x < 11), 1, 16) == 11')
t('CONC', '''
import threading
def in_order():
    out, a, b = [], threading.Semaphore(0), threading.Semaphore(0)
    def first():
        out.append(1)
        a.release()
    def second():
        a.acquire()
        out.append(2)
        b.release()
    def third():
        b.acquire()
        out.append(3)
    threads = [threading.Thread(target=f) for f in (third, second, first)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return out
''', 'in_order() == [1,2,3]')
t('SQL', '''
-- top earner(s) of each department
SELECT dept, name, salary
FROM (SELECT *, RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS r
      FROM emp) AS ranked
WHERE r = 1
ORDER BY dept, name;
''', [('HR', 'Di', 70), ('IT', 'Ann', 90), ('IT', 'Ed', 90)], lang='sql')
t('SHELL', r'''
# most frequent words first
tr -s ' ' '\n' < words.txt | sort | uniq -c | sort -rn | head -3
''', 'the', lang='bash')
t('JS', '''
function debounce(fn, ms) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}
''', "let n=0; const f=debounce(()=>n++,5); f(); f(); f(); setTimeout(()=>process.exit(n===1?0:1),40);", lang='javascript')

# ---------- advanced ----------
t('A_HLD', '''
def decompose(tree, root=0):
    n = len(tree)
    parent, depth, size, heavy = [-1]*n, [0]*n, [1]*n, [-1]*n
    order = [root]
    for u in order:
        for v in tree[u]:
            if v != parent[u]:
                parent[v], depth[v] = u, depth[u] + 1
                order.append(v)
    for u in reversed(order[1:]):
        p = parent[u]
        size[p] += size[u]
        if heavy[p] < 0 or size[u] > size[heavy[p]]:
            heavy[p] = u
    head, pos, t = [root]*n, [0]*n, 0
    stack = [root]
    while stack:                   # lay each heavy chain out contiguously
        u = stack.pop()
        h = head[u]
        while u >= 0:
            head[u], pos[u], t = h, t, t + 1
            for v in tree[u]:
                if v != parent[u] and v != heavy[u]:
                    head[v] = v
                    stack.append(v)
            u = heavy[u]
    return parent, depth, head, pos

def path_ranges(hld, u, v):        # feed each range to a segment tree
    parent, depth, head, pos = hld
    while head[u] != head[v]:
        if depth[head[u]] < depth[head[v]]:
            u, v = v, u
        yield pos[head[u]], pos[u]
        u = parent[head[u]]
    a, b = sorted((pos[u], pos[v]))
    yield a, b
''', '(lambda h: sum(b-a+1 for a,b in path_ranges(h, 5, 2)) == 5)(decompose([[1,2],[0,3,4],[0],[1],[1,5],[4]]))')
t('A_CENTROID', '''
def count_pairs_at_distance(tree, k):
    gone, total = [False]*len(tree), 0
    def size(u, p, s):
        s[u] = 1 + sum(size(v, u, s) for v in tree[u] if v != p and not gone[v])
        return s[u]
    def depths(u, p, d, out):
        out.append(d)
        for v in tree[u]:
            if v != p and not gone[v]:
                depths(v, u, d + 1, out)
    def solve(root):
        nonlocal total
        s = {}
        n, c, p = size(root, -1, s), root, -1
        while True:                # walk towards the heavy side
            big = next((v for v in tree[c] if v != p and not gone[v] and s[v] * 2 > n), None)
            if big is None:
                break
            c, p = big, c
        seen = {0: 1}
        for v in tree[c]:
            if not gone[v]:
                d = []
                depths(v, c, 1, d)
                total += sum(seen.get(k - x, 0) for x in d)
                for x in d:
                    seen[x] = seen.get(x, 0) + 1
        gone[c] = True
        for v in tree[c]:
            if not gone[v]:
                solve(v)
    solve(0)
    return total
''', 'count_pairs_at_distance([[1,2],[0,3],[0],[1]], 2) == 2')
t('A_DSUTREE', '''
def distinct_colors(tree, color):
    ans = [0]*len(tree)
    def go(u, p):
        bag = {color[u]}
        for v in tree[u]:
            if v != p:
                other = go(v, u)
                if len(other) > len(bag):
                    bag, other = other, bag     # keep the big one
                bag |= other                    # pour the small one
        ans[u] = len(bag)
        return bag
    go(0, -1)
    return ans
''', 'distinct_colors([[1,2],[0],[0]], [1,1,2]) == [2,1,1]')
t('A_PSEG', '''
# node = (count, left, right); updates copy only one root-to-leaf path
def insert(node, l, r, x):
    cnt, a, b = node or (0, None, None)
    if l == r:
        return (cnt + 1, None, None)
    m = (l + r) // 2
    if x <= m:
        a = insert(a, l, m, x)
    else:
        b = insert(b, m + 1, r, x)
    return (cnt + 1, a, b)

def kth(old, new, l, r, k):        # k-th smallest added between the versions
    if l == r:
        return l
    m = (l + r) // 2
    a0, b0 = (old[1], old[2]) if old else (None, None)
    a1, b1 = (new[1], new[2]) if new else (None, None)
    left = (a1[0] if a1 else 0) - (a0[0] if a0 else 0)
    if k <= left:
        return kth(a0, a1, l, m, k)
    return kth(b0, b1, m + 1, r, k - left)

def versions(a, hi):
    roots = [None]
    for x in a:
        roots.append(insert(roots[-1], 0, hi, x))
    return roots
''', '(lambda v: kth(v[1], v[4], 0, 9, 2) == 5)(versions([3,7,2,5,9], 9))')
t('A_LCT', '''
class Node:
    def __init__(self):
        self.c, self.p, self.rev = [None, None], None, False

def is_root(x):
    return x.p is None or x not in x.p.c

def push(x):
    if x.rev:
        x.c.reverse()
        for y in x.c:
            if y:
                y.rev = not y.rev
        x.rev = False

def rotate(x):
    p, g = x.p, x.p.p
    d = p.c[1] is x
    b = x.c[not d]
    if not is_root(p):
        g.c[g.c[1] is p] = x
    x.p, p.p = g, x
    p.c[d], x.c[not d] = b, p
    if b:
        b.p = p

def splay(x):
    while not is_root(x):
        p = x.p
        if not is_root(p):
            push(p.p)
        push(p)
        push(x)
        if not is_root(p):
            rotate(p if (p.p.c[1] is p) == (p.c[1] is x) else x)
        rotate(x)
    push(x)

def access(x):
    last, y = None, x
    while y:
        splay(y)
        y.c[1] = last
        last, y = y, y.p
    splay(x)

def make_root(x):
    access(x)
    x.rev = not x.rev

def find_root(x):
    access(x)
    push(x)
    while x.c[0]:
        x = x.c[0]
        push(x)
    splay(x)
    return x

def link(x, y):
    make_root(x)
    x.p = y

def cut(x, y):                     # the edge must exist
    make_root(x)
    access(y)
    y.c[0] = x.p = None
''', '(lambda a,b,c: (link(a,b), link(b,c), find_root(a) is find_root(c), cut(a,b), find_root(a) is find_root(c))[2::2] == (True, False))(Node(), Node(), Node())')
t('A_BEATS', '''
class Beats:                       # range chmin with range sum
    def __init__(self, a):
        n = len(a)
        self.n, self.mx, self.se, self.c, self.s = n, [0]*4*n, [0]*4*n, [0]*4*n, [0]*4*n
        self._build(1, 0, n-1, a)
    def _pull(self, i):
        l, r = 2*i, 2*i+1
        self.s[i] = self.s[l] + self.s[r]
        self.mx[i] = max(self.mx[l], self.mx[r])
        self.c[i] = sum(self.c[j] for j in (l, r) if self.mx[j] == self.mx[i])
        self.se[i] = max(self.se[j] if self.mx[j] == self.mx[i] else self.mx[j] for j in (l, r))
    def _build(self, i, l, r, a):
        if l == r:
            self.mx[i] = self.s[i] = a[l]
            self.se[i], self.c[i] = float('-inf'), 1
            return
        m = (l+r)//2
        self._build(2*i, l, m, a)
        self._build(2*i+1, m+1, r, a)
        self._pull(i)
    def _apply(self, i, v):
        if v < self.mx[i]:
            self.s[i] -= (self.mx[i] - v) * self.c[i]
            self.mx[i] = v
    def _push(self, i):
        self._apply(2*i, self.mx[i])
        self._apply(2*i+1, self.mx[i])
    def chmin(self, ql, qr, v, i=1, l=0, r=None):
        r = self.n-1 if r is None else r
        if qr < l or r < ql or self.mx[i] <= v:
            return
        if ql <= l and r <= qr and self.se[i] < v:
            self._apply(i, v)
            return
        self._push(i)
        m = (l+r)//2
        self.chmin(ql, qr, v, 2*i, l, m)
        self.chmin(ql, qr, v, 2*i+1, m+1, r)
        self._pull(i)
''', '(lambda b: (b.chmin(0,2,4), b.s[1] == 4+4+2+9)[1])(Beats([5,7,2,9]))')
t('A_LICHAO', '''
class LiChao:                      # max of lines at integer x in [lo, hi]
    def __init__(self, lo, hi):
        self.lo, self.hi, self.line = lo, hi, {}
    def add(self, m, b, node=1, l=None, r=None):
        l, r = (self.lo, self.hi) if l is None else (l, r)
        if node not in self.line:
            self.line[node] = (m, b)
            return
        M, B = self.line[node]
        mid = (l + r) // 2
        if m*mid + b > M*mid + B:
            self.line[node] = (m, b)
            m, b, M, B = M, B, m, b      # push the loser down
        if l == r:
            return
        if m*l + b > M*l + B:
            self.add(m, b, 2*node, l, mid)
        else:
            self.add(m, b, 2*node+1, mid+1, r)
    def query(self, x):
        node, l, r, best = 1, self.lo, self.hi, float('-inf')
        while node in self.line:
            m, b = self.line[node]
            best = max(best, m*x + b)
            mid = (l + r) // 2
            node, l, r = (2*node, l, mid) if x <= mid else (2*node+1, mid+1, r)
        return best
''', '(lambda t: (t.add(1,0), t.add(-1,10), t.add(0,3), t.query(0) == 10 and t.query(9) == 9 and t.query(5) == 5)[-1])(LiChao(0,10))')
t('A_SLOPE', '''
from heapq import heappush, heappushpop
def cost_to_nondecreasing(a):      # min total |change|
    heap, cost = [], 0             # max-heap of breakpoints (negated)
    for x in a:
        top = -heappushpop(heap, -x) if heap else x
        if top > x:
            cost += top - x
            heappush(heap, -x)
        else:
            heappush(heap, -x)
    return cost
''', 'cost_to_nondecreasing([5,4,3]) == 2 and cost_to_nondecreasing([3,2,-1,2,11]) == 4')
t('A_ALIENS', '''
# split into exactly k segments minimising the sum of squared segment sums
def min_split(a, k):
    n = len(a)
    pre = [0]
    for x in a:
        pre.append(pre[-1] + x)
    def solve(pen):                # no k in the state: pay pen per segment
        dp, used = [0] + [None]*n, [0]*(n+1)
        for i in range(1, n+1):
            dp[i], used[i] = min((dp[j] + (pre[i]-pre[j])**2 + pen, used[j] + 1) for j in range(i))
        return dp[n], used[n]
    lo, hi = -1, pre[n]**2 + 1     # ties prefer fewer segments
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if solve(mid)[1] <= k:
            hi = mid
        else:
            lo = mid
    return solve(hi)[0] - hi * k
''', 'min_split([1,2,3,4], 2) == 52 and min_split([1,2,3,4], 4) == 30')
t('A_SOS', '''
def sum_over_subsets(f, bits):
    g = f[:]
    for b in range(bits):
        for mask in range(1 << bits):
            if mask >> b & 1:
                g[mask] += g[mask ^ (1 << b)]
    return g
''', 'sum_over_subsets([1,2,3,4], 2) == [1,3,4,10]')
t('A_FFT', '''
P, G = 998244353, 3
def ntt(a, invert=False):
    n, j = len(a), 0
    for i in range(1, n):
        bit = n >> 1
        while j & bit:
            j ^= bit
            bit >>= 1
        j |= bit
        if i < j:
            a[i], a[j] = a[j], a[i]
    length = 2
    while length <= n:
        w = pow(G, (P - 1) // length, P)
        if invert:
            w = pow(w, P - 2, P)
        for i in range(0, n, length):
            wn = 1
            for k in range(i, i + length // 2):
                u, v = a[k], a[k + length//2] * wn % P
                a[k], a[k + length//2] = (u + v) % P, (u - v) % P
                wn = wn * w % P
        length *= 2
    if invert:
        inv = pow(n, P - 2, P)
        a[:] = [x * inv % P for x in a]
    return a

def convolve(a, b):
    n = 1
    while n < len(a) + len(b) - 1:
        n *= 2
    fa = ntt(a + [0]*(n - len(a)))
    fb = ntt(b + [0]*(n - len(b)))
    return ntt([x*y % P for x, y in zip(fa, fb)], True)[:len(a) + len(b) - 1]
''', 'convolve([1,2,3], [4,5]) == [4,13,22,15]')
t('A_XORBASIS', '''
def add(basis, x):                 # basis[i] has highest bit i
    while x:
        h = x.bit_length() - 1
        if h not in basis:
            basis[h] = x
            return True
        x ^= basis[h]
    return False

def max_xor(a):
    basis, best = {}, 0
    for x in a:
        add(basis, x)
    for h in sorted(basis, reverse=True):
        best = max(best, best ^ basis[h])
    return best
''', 'max_xor([3,10,5,25,2,8]) == 31')
t('A_MOBIUS', '''
def coprime_pairs(n):              # pairs 1 <= a, b <= n with gcd 1
    mu = [0]*(n+1)
    mu[1] = 1
    for d in range(1, n+1):        # sum of mu over divisors is 0 for m > 1
        for m in range(2*d, n+1, d):
            mu[m] -= mu[d]
    return sum(mu[d] * (n//d)**2 for d in range(1, n+1))
''', 'coprime_pairs(3) == 7 and coprime_pairs(1) == 1')
t('A_BM', '''
P = 10**9 + 7
def berlekamp_massey(s):           # returns c with s[i] = sum c[j]*s[i-1-j]
    cur, last, lf, ld = [], [], 0, 0
    for i, x in enumerate(s):
        d = (x - sum(c * s[i-1-j] for j, c in enumerate(cur))) % P
        if not d:
            continue
        if not cur:
            cur, lf, ld = [0]*(i+1), i, d
            continue
        k = d * pow(ld, P-2, P) % P
        new = [0]*(i - lf - 1) + [k] + [-k*c % P for c in last]
        new += [0]*(len(cur) - len(new))
        for j, c in enumerate(cur):
            new[j] = (new[j] + c) % P
        if len(cur) <= len(last) + i - lf:
            last, lf, ld = cur, i, d
        cur = new
    return cur
''', 'berlekamp_massey([1,1,2,3,5,8,13,21]) == [1,1]')
t('A_BRIDGE', '''
def bridges(adj):
    tin, low, out, clock = [0]*len(adj), [0]*len(adj), [], 0
    def dfs(u, parent):
        nonlocal clock
        clock += 1
        tin[u] = low[u] = clock
        skipped = False
        for v in adj[u]:
            if v == parent and not skipped:
                skipped = True     # the tree edge itself, once
            elif tin[v]:
                low[u] = min(low[u], tin[v])
            else:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > tin[u]:
                    out.append((u, v))
    for s in range(len(adj)):
        if not tin[s]:
            dfs(s, -1)
    return out
''', 'bridges([[1,2],[0,2],[0,1,3],[2]]) == [(2,3)]')
t('A_OFFDSU', '''
# edges alive during [l, r) time steps; returns component count at each step
def offline_components(n, T, edges):
    tree = [[] for _ in range(4*T)]
    def put(i, l, r, ql, qr, e):
        if qr <= l or r <= ql:
            return
        if ql <= l and r <= qr:
            tree[i].append(e)
            return
        m = (l+r)//2
        put(2*i, l, m, ql, qr, e)
        put(2*i+1, m, r, ql, qr, e)
    for l, r, a, b in edges:
        put(1, 0, T, l, r, (a, b))
    p, size, comps, ans = list(range(n)), [1]*n, n, [0]*T
    def find(x):                   # no path compression: must undo
        while p[x] != x:
            x = p[x]
        return x
    def go(i, l, r):
        nonlocal comps
        done = []
        for a, b in tree[i]:
            a, b = find(a), find(b)
            if a != b:
                if size[a] < size[b]:
                    a, b = b, a
                p[b] = a
                size[a] += size[b]
                comps -= 1
                done.append((a, b))
        if r - l == 1:
            ans[l] = comps
        else:
            m = (l+r)//2
            go(2*i, l, m)
            go(2*i+1, m, r)
        for a, b in reversed(done):
            p[b] = b
            size[a] -= size[b]
            comps += 1
    go(1, 0, T)
    return ans
''', 'offline_components(3, 3, [(0,2,0,1), (1,3,1,2)]) == [2,1,2]')


def check(code):
    lang, src, test = T[code]
    if lang == 'python':
        ns = {}
        exec(src, ns)
        return eval(test, ns)
    if lang == 'sql':
        db = sqlite3.connect(':memory:')
        db.execute('create table emp(name, dept, salary)')
        db.executemany('insert into emp values (?,?,?)', [('Ann', 'IT', 90), ('Bo', 'HR', 60), ('Cy', 'IT', 80), ('Di', 'HR', 70), ('Ed', 'IT', 90)])
        return db.execute(src).fetchall() == test
    if lang == 'javascript':
        return subprocess.run(['node', '-e', src + '\n' + test]).returncode == 0
    if lang == 'bash':
        sh = shutil.which('bash')
        r = subprocess.run([sh, '-c', "printf 'the day is\\nis sunny the\\nthe the' > words.txt\n" + src + '\nrm words.txt'], capture_output=True, text=True)
        return test in r.stdout.split('\n')[0]


if __name__ == '__main__':
    bad = []
    for code in T:
        try:
            if not check(code):
                bad.append((code, 'wrong result'))
        except Exception as e:
            bad.append((code, repr(e)))
    print(len(T), 'templates,', len(T) - len(bad), 'pass', bad or '')
    sys.exit(bool(bad))
