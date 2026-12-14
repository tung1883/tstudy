# code | name | signals (when to suspect it) | key idea | cost | LeetCode examples
RAW = """
# Arrays and strings
HASH|Hash map / set lookup|"seen before", pair with a given sum, group by signature, frequency|Store what you have passed, keyed so the partner you need is an O(1) lookup|O(n)|1,49,128
COUNT|Frequency counting|anagrams, majority, how many of each value|Count array or map, then reason about the counts instead of the elements|O(n)|242,347,169
PREFIX|Prefix sum / difference array|many range sums, subarray sum equals k, many range additions|sum(l..r)=P[r]-P[l-1]; count earlier prefixes in a map; difference array for offline range adds|O(n)|560,303,1109
KADANE|Kadane (best subarray)|max/min sum or product of a contiguous subarray|Best ending here = extend previous or restart; for products keep both max and min|O(n)|53,152,918
TWOPTR|Two pointers (opposite or same direction)|sorted array, pairs/triplets, palindrome check, in-place filtering|Each step proves one end can never be part of a better answer, so move it|O(n) after sort|15,11,42
WINDOW|Sliding window|longest/shortest contiguous substring or subarray with a constraint|Grow right, shrink left while invalid; needs validity to be monotone (else use prefix sums). exactly(k)=atMost(k)-atMost(k-1)|O(n)|3,76,424
CYCLIC|Cyclic sort / index as hash|values in 1..n, find missing or duplicate, O(1) space|Put value v at index v-1, or mark index v by negating|O(n), O(1)|41,268,448
MATRIX|Matrix traversal|spiral, rotate, in-place grid transforms|Handle layers or boundaries; rotate = transpose + reverse; encode two states in one cell|O(nm)|54,48,73
SIM|Simulation / direct implementation|statement describes a process, small limits|Do exactly what it says; the work is clean state and edge cases. Look for a cycle if steps are huge|as stated|1041,54,68
STRING|String processing / parsing|formatting, splitting, converting, validating|Scan with an explicit state; build output in a list, not by repeated concatenation|O(n)|8,14,68
# Matching on strings
KMP|KMP / Z-function|find pattern in text, borders, periods of a string|Failure function reuses the matched prefix instead of restarting|O(n+m)|28,459,214
RHASH|Rolling hash|compare many substrings, duplicate substring|Polynomial hash of prefixes gives O(1) substring compare; often with binary search on length|O(n log n)|187,1044,1316
TRIE|Trie|prefix queries, dictionary of words, maximum XOR|Walk one node per character (or bit); store counts or best value on nodes|O(length)|208,212,421
SUFFIX|Suffix array / automaton / Aho-Corasick|many patterns at once, k-th substring, distinct substrings|Index all suffixes (SA+LCP, SAM) or all patterns (AC automaton)|O(n log n)|1163,1032,1698
PALIN|Palindromes|longest or count of palindromic substrings, min cuts|Expand around 2n-1 centres, Manacher for O(n), or interval DP|O(n^2) or O(n)|5,647,132
# Sorting and searching
SORT|Sort first|order does not matter in the answer, closest pairs, grouping|After sorting, neighbours are the only candidates; or design a custom comparator|O(n log n)|179,252,274
BSEARCH|Binary search on sorted data|sorted / rotated input, first position that satisfies|Keep an invariant: predicate false left, true right|O(log n)|33,34,4
BSANS|Binary search on the answer|"minimize the maximum", "maximize the minimum", feasibility is easy to check|If x works, x+1 works: search x and write check(x)|O(n log V)|875,410,1011
TERNARY|Ternary search|unimodal / convex function, optimise a real value|Compare two inner points and drop a third; integers: binary search on the slope|O(log V)|1515,1956
QSEL|Quickselect / bucket|k-th largest, top k without full sort|Partition around a pivot and recurse on one side, or bucket by value/frequency|O(n) average|215,973,347
DNC|Divide and conquer|answer = left, right, or crossing; count inversions|Solve halves, then combine in linear time (merge sort, CDQ)|O(n log n)|23,315,493
MITM|Meet in the middle|n about 30-45, subset sums|Enumerate each half (2^(n/2)), match with sort or hash|O(2^(n/2) n)|1755,2035,805
# Stacks, queues, heaps, lists
STACK|Stack|matching brackets, nesting, undo, expression evaluation|The most recent unresolved item is on top|O(n)|20,224,394
MONO|Monotonic stack|next greater/smaller, spans, histogram, sum over all subarray minima|Pop everything the new element dominates; each pop finalises that element's boundary|O(n)|739,84,907
MONOQ|Monotonic deque|sliding window max/min, DP with window transition|Deque holds only candidates that can still win; drop expired from the front|O(n)|239,862,1438
HEAP|Heap / priority queue|repeatedly take the best, k-th in a stream, merge k lists, scheduling|Keep only what can matter in a heap; two heaps for median; lazy deletion|O(n log k)|295,23,502
LIST|Linked list manipulation|reverse, reorder, merge, delete nodes|Dummy head, and save next before rewiring|O(n), O(1)|206,25,21
FASTSLOW|Fast and slow pointers|cycle detection, middle node, repeated function application|Speeds 1 and 2 meet inside any cycle; restart one to find the entry|O(n), O(1)|141,142,287
# Trees
TREE|Tree DFS / BFS|depth, paths, views, serialise, construct|Ask what each node needs from children (return value) and from parent (argument)|O(n)|104,102,297
BST|Binary search tree / ordered set|k-th smallest, floor/ceiling, dynamic sorted data|Inorder is sorted; TreeMap/multiset gives predecessor and successor in O(log n)|O(log n)|98,230,729
TREEDP|DP on trees|best set/path in a tree, answer for every root|Post-order states per node (taken/not taken); reroot to get all roots in O(n)|O(n)|124,337,834
LCA|LCA / binary lifting|k-th ancestor, path queries between two nodes|up[k][v] = up[k-1][up[k-1][v]]; dist = d[u]+d[v]-2d[lca]. Euler tour turns subtrees into ranges|O(log n) per query|236,1483,2846
# Graphs
GRAPH|Graph / grid DFS and BFS|connected regions, reachability, fewest steps with unit cost|Visited set; BFS gives shortest unweighted distance; multi-source BFS starts all sources at once; state can be (node, extra)|O(V+E)|200,994,127
TOPO|Topological sort / DAG|prerequisites, ordering, dependencies|Repeatedly remove in-degree 0; leftover means a cycle. Longest path on a DAG is DP in that order|O(V+E)|207,210,269
DSU|Union find|merging groups, connectivity as edges arrive, offline queries by threshold|Path compression + union by size; reverse time to turn deletions into unions|near O(1)|684,721,547
DIJKSTRA|Shortest paths|weighted edges, minimum cost to reach|Dijkstra (non-negative), 0-1 BFS, Bellman-Ford (negative / k edges), Floyd-Warshall (all pairs, n<=500)|O(E log V)|743,787,1334
MST|Minimum spanning tree|connect everything at minimum total cost|Kruskal: cheapest edge that joins two components; Prim for dense graphs|O(E log E)|1584,1135,1489
SCC|SCC, bridges, 2-SAT|critical connections, mutual reachability, boolean clauses of two|Tarjan low-link; condense SCCs into a DAG; x and not-x in one SCC means unsatisfiable|O(V+E)|1192,1568
EULER|Eulerian path|use every edge exactly once|Check degrees, then Hierholzer|O(E)|332,753,2097
FLOW|Max flow / matching|assignment with capacities, bipartite pairing, min cut|Model as source-sink network (Dinic); Hopcroft-Karp or Hungarian for matching|polynomial|1349,1820,2172
# Search
BACKTRACK|Backtracking|list all subsets/permutations/solutions, n<=20|Choose, recurse, undo; prune early and skip equal siblings after sorting|exponential|46,78,51
BRUTE|Complete search / enumeration|tiny limits, or enumerate one variable and solve the rest|Count operations first; fix the hardest variable in a loop|by limits|204,2304
# Dynamic programming
DP1D|Linear DP|ways or best value along a sequence, choices depend on a few earlier states|dp[i] from earlier dp; define the state in one sentence before coding|O(n) or O(n^2)|70,198,139
DPGRID|Grid DP|paths in a matrix, largest square|dp[r][c] from up/left (or previous row)|O(nm)|62,64,221
KNAP|Knapsack / subset sum|pick items under a budget, partition, coin change|dp over capacity; iterate capacity downward for 0/1, upward for unlimited; bitset to speed up|O(nW)|416,322,494
LIS|Longest increasing subsequence|chains, envelopes, minimum removals to be ordered|tails[] + binary search, or BIT over values|O(n log n)|300,354,1964
STRDP|Two-sequence DP (LCS / edit distance)|align, transform or match two strings|dp[i][j] over prefixes of both|O(nm)|1143,72,10
INTERVAL|Interval DP|merge or burst adjacent items, answer for a segment|dp[l][r] by increasing length; pick the split or the LAST operation|O(n^3)|312,1039,1547
STATEDP|State machine DP|buy/sell stock, cooldown, at most k times, alternating modes|dp[i][mode]; draw the transitions between modes|O(n k)|122,309,188
BITDP|Bitmask DP|n<=20, assign or visit each item once|dp[mask] or dp[mask][last]; iterate submasks for partitions|O(2^n n)|847,691,1125
DIGIT|Digit DP|count numbers in [L,R] with a digit property|Walk digits with (pos, tight, started, state); answer f(R)-f(L-1)|O(digits*states)|233,902,1012
DPOPT|DP optimisation|DP is right but too slow|Monotonic deque, convex hull trick, divide and conquer opt, Knuth, matrix power|varies|552,1696,1478
# Greedy and construction
GREEDY|Greedy with exchange argument|a local choice looks safe; maximise count or minimise cost|Sort by the right key, then prove swapping never helps. If you cannot prove it, try DP|O(n log n)|55,134,621
INTERVALS|Interval scheduling / sweep line|meetings, overlaps, merge, points covering segments|Sort by start (merge) or end (select); events +1/-1 for max overlap|O(n log n)|56,435,253
CONSTRUCT|Constructive|"print any valid answer"|Solve n=1,2,3,4 by hand, find a repeating structure or parity rule|usually O(n)|667,942,1968
# Math
BITS|Bit manipulation|XOR, AND, OR, powers of two|Treat each bit independently; x^x=0; x&(x-1) drops the lowest bit|O(n * bits)|136,338,201
NUMTH|Number theory|divisors, primes, gcd, modulo|Sieve, factorise to sqrt(n), gcd, fast power, modular inverse, CRT|sqrt or n log log n|204,50,1979
COMB|Combinatorics|count the ways, answer modulo 1e9+7, large n|Precompute factorials; count complements; stars and bars; inclusion-exclusion|O(n)|62,96,1569
PROB|Probability / expected value / randomised|random picks, expectation, sample from a stream|Linearity of expectation; DP over states; reservoir sampling|varies|384,398,837
GAME|Game theory|two players play optimally|Win if some move reaches a losing state; Sprague-Grundy XOR for independent games; minimax DP|states*moves|292,486,877
GEOM|Geometry|points, lines, areas, angles|Cross product for orientation, hull, sweep by angle; stay in integers|O(n log n)|149,587,963
MATH|Math / formula / pattern finding|huge n, closed form expected|Compute small cases, find the period, invariant or formula|O(1) or O(log n)|7,9,172
MATRIXPOW|Linear algebra (matrix power, FFT, Gauss)|linear recurrence with n up to 1e18, convolution, xor basis|Matrix exponentiation; FFT/NTT for convolution; Gaussian elimination|k^3 log n|509,552
# Data structures and design
RANGE|Fenwick / segment tree / sqrt|queries AND updates interleaved on ranges|BIT for invertible sums; segment tree (lazy) for min/max/assign; Mo or sqrt for offline|O(log n)|307,315,699
DESIGN|Data structure design|"implement a class" with operation costs|Combine structures so each operation hits its target (LRU = hash + doubly linked list)|per op|146,380,155
# Special problem types
INTERACT|Interactive|you query a hidden object with limited questions|Binary search or information halving; count queries; flush output|log queries|374,278
CONC|Concurrency|threads must run in order|Semaphores, condition variables; impose a lock order to avoid deadlock|-|1114,1226
SQL|SQL / Pandas|database problems|Join, GROUP BY + HAVING, window functions (rank, lag, running sum), recursive CTE|-|175,184,185
SHELL|Shell script|text processing on the command line|awk, sed, sort, uniq|-|192,195
JS|JavaScript / language features|closures, promises, debounce, array methods|Know the language runtime: closures, this, event loop|-|2620,2627
"""
P = {}
GROUPS = []
for line in RAW.strip().split('\n'):
    if line.startswith('#'):
        GROUPS.append((line[2:], []))
        continue
    c, name, sig, idea, cost, ex = line.split('|')
    P[c] = dict(name=name, sig=sig, idea=idea, cost=cost, ex=[int(x) for x in ex.split(',')])
    GROUPS[-1][1].append(c)
