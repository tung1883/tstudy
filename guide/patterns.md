# Patterns and key ideas

Generated from patterns.py. Numbers are LeetCode problems.

## Arrays and strings

### HASH - Hash map / set lookup

- Spot it: "seen before", pair with a given sum, group by signature, frequency
- Key idea: Store what you have passed, keyed so the partner you need is an O(1) lookup
- Cost: O(n)
- Practise: 1, 49, 128

### COUNT - Frequency counting

- Spot it: anagrams, majority, how many of each value
- Key idea: Count array or map, then reason about the counts instead of the elements
- Cost: O(n)
- Practise: 242, 347, 169

### PREFIX - Prefix sum / difference array

- Spot it: many range sums, subarray sum equals k, many range additions
- Key idea: sum(l..r)=P[r]-P[l-1]; count earlier prefixes in a map; difference array for offline range adds
- Cost: O(n)
- Practise: 560, 303, 1109

### KADANE - Kadane (best subarray)

- Spot it: max/min sum or product of a contiguous subarray
- Key idea: Best ending here = extend previous or restart; for products keep both max and min
- Cost: O(n)
- Practise: 53, 152, 918

### TWOPTR - Two pointers (opposite or same direction)

- Spot it: sorted array, pairs/triplets, palindrome check, in-place filtering
- Key idea: Each step proves one end can never be part of a better answer, so move it
- Cost: O(n) after sort
- Practise: 15, 11, 42

### WINDOW - Sliding window

- Spot it: longest/shortest contiguous substring or subarray with a constraint
- Key idea: Grow right, shrink left while invalid; needs validity to be monotone (else use prefix sums). exactly(k)=atMost(k)-atMost(k-1)
- Cost: O(n)
- Practise: 3, 76, 424

### CYCLIC - Cyclic sort / index as hash

- Spot it: values in 1..n, find missing or duplicate, O(1) space
- Key idea: Put value v at index v-1, or mark index v by negating
- Cost: O(n), O(1)
- Practise: 41, 268, 448

### MATRIX - Matrix traversal

- Spot it: spiral, rotate, in-place grid transforms
- Key idea: Handle layers or boundaries; rotate = transpose + reverse; encode two states in one cell
- Cost: O(nm)
- Practise: 54, 48, 73

### SIM - Simulation / direct implementation

- Spot it: statement describes a process, small limits
- Key idea: Do exactly what it says; the work is clean state and edge cases. Look for a cycle if steps are huge
- Cost: as stated
- Practise: 1041, 54, 68

### STRING - String processing / parsing

- Spot it: formatting, splitting, converting, validating
- Key idea: Scan with an explicit state; build output in a list, not by repeated concatenation
- Cost: O(n)
- Practise: 8, 14, 68

## Matching on strings

### KMP - KMP / Z-function

- Spot it: find pattern in text, borders, periods of a string
- Key idea: Failure function reuses the matched prefix instead of restarting
- Cost: O(n+m)
- Practise: 28, 459, 214

### RHASH - Rolling hash

- Spot it: compare many substrings, duplicate substring
- Key idea: Polynomial hash of prefixes gives O(1) substring compare; often with binary search on length
- Cost: O(n log n)
- Practise: 187, 1044, 1316

### TRIE - Trie

- Spot it: prefix queries, dictionary of words, maximum XOR
- Key idea: Walk one node per character (or bit); store counts or best value on nodes
- Cost: O(length)
- Practise: 208, 212, 421

### SUFFIX - Suffix array / automaton / Aho-Corasick

- Spot it: many patterns at once, k-th substring, distinct substrings
- Key idea: Index all suffixes (SA+LCP, SAM) or all patterns (AC automaton)
- Cost: O(n log n)
- Practise: 1163, 1032, 1698

### PALIN - Palindromes

- Spot it: longest or count of palindromic substrings, min cuts
- Key idea: Expand around 2n-1 centres, Manacher for O(n), or interval DP
- Cost: O(n^2) or O(n)
- Practise: 5, 647, 132

## Sorting and searching

### SORT - Sort first

- Spot it: order does not matter in the answer, closest pairs, grouping
- Key idea: After sorting, neighbours are the only candidates; or design a custom comparator
- Cost: O(n log n)
- Practise: 179, 252, 274

### BSEARCH - Binary search on sorted data

- Spot it: sorted / rotated input, first position that satisfies
- Key idea: Keep an invariant: predicate false left, true right
- Cost: O(log n)
- Practise: 33, 34, 4

### BSANS - Binary search on the answer

- Spot it: "minimize the maximum", "maximize the minimum", feasibility is easy to check
- Key idea: If x works, x+1 works: search x and write check(x)
- Cost: O(n log V)
- Practise: 875, 410, 1011

### TERNARY - Ternary search

- Spot it: unimodal / convex function, optimise a real value
- Key idea: Compare two inner points and drop a third; integers: binary search on the slope
- Cost: O(log V)
- Practise: 1515, 1956

### QSEL - Quickselect / bucket

- Spot it: k-th largest, top k without full sort
- Key idea: Partition around a pivot and recurse on one side, or bucket by value/frequency
- Cost: O(n) average
- Practise: 215, 973, 347

### DNC - Divide and conquer

- Spot it: answer = left, right, or crossing; count inversions
- Key idea: Solve halves, then combine in linear time (merge sort, CDQ)
- Cost: O(n log n)
- Practise: 23, 315, 493

### MITM - Meet in the middle

- Spot it: n about 30-45, subset sums
- Key idea: Enumerate each half (2^(n/2)), match with sort or hash
- Cost: O(2^(n/2) n)
- Practise: 1755, 2035, 805

## Stacks, queues, heaps, lists

### STACK - Stack

- Spot it: matching brackets, nesting, undo, expression evaluation
- Key idea: The most recent unresolved item is on top
- Cost: O(n)
- Practise: 20, 224, 394

### MONO - Monotonic stack

- Spot it: next greater/smaller, spans, histogram, sum over all subarray minima
- Key idea: Pop everything the new element dominates; each pop finalises that element's boundary
- Cost: O(n)
- Practise: 739, 84, 907

### MONOQ - Monotonic deque

- Spot it: sliding window max/min, DP with window transition
- Key idea: Deque holds only candidates that can still win; drop expired from the front
- Cost: O(n)
- Practise: 239, 862, 1438

### HEAP - Heap / priority queue

- Spot it: repeatedly take the best, k-th in a stream, merge k lists, scheduling
- Key idea: Keep only what can matter in a heap; two heaps for median; lazy deletion
- Cost: O(n log k)
- Practise: 295, 23, 502

### LIST - Linked list manipulation

- Spot it: reverse, reorder, merge, delete nodes
- Key idea: Dummy head, and save next before rewiring
- Cost: O(n), O(1)
- Practise: 206, 25, 21

### FASTSLOW - Fast and slow pointers

- Spot it: cycle detection, middle node, repeated function application
- Key idea: Speeds 1 and 2 meet inside any cycle; restart one to find the entry
- Cost: O(n), O(1)
- Practise: 141, 142, 287

## Trees

### TREE - Tree DFS / BFS

- Spot it: depth, paths, views, serialise, construct
- Key idea: Ask what each node needs from children (return value) and from parent (argument)
- Cost: O(n)
- Practise: 104, 102, 297

### BST - Binary search tree / ordered set

- Spot it: k-th smallest, floor/ceiling, dynamic sorted data
- Key idea: Inorder is sorted; TreeMap/multiset gives predecessor and successor in O(log n)
- Cost: O(log n)
- Practise: 98, 230, 729

### TREEDP - DP on trees

- Spot it: best set/path in a tree, answer for every root
- Key idea: Post-order states per node (taken/not taken); reroot to get all roots in O(n)
- Cost: O(n)
- Practise: 124, 337, 834

### LCA - LCA / binary lifting

- Spot it: k-th ancestor, path queries between two nodes
- Key idea: up[k][v] = up[k-1][up[k-1][v]]; dist = d[u]+d[v]-2d[lca]. Euler tour turns subtrees into ranges
- Cost: O(log n) per query
- Practise: 236, 1483, 2846

## Graphs

### GRAPH - Graph / grid DFS and BFS

- Spot it: connected regions, reachability, fewest steps with unit cost
- Key idea: Visited set; BFS gives shortest unweighted distance; multi-source BFS starts all sources at once; state can be (node, extra)
- Cost: O(V+E)
- Practise: 200, 994, 127

### TOPO - Topological sort / DAG

- Spot it: prerequisites, ordering, dependencies
- Key idea: Repeatedly remove in-degree 0; leftover means a cycle. Longest path on a DAG is DP in that order
- Cost: O(V+E)
- Practise: 207, 210, 269

### DSU - Union find

- Spot it: merging groups, connectivity as edges arrive, offline queries by threshold
- Key idea: Path compression + union by size; reverse time to turn deletions into unions
- Cost: near O(1)
- Practise: 684, 721, 547

### DIJKSTRA - Shortest paths

- Spot it: weighted edges, minimum cost to reach
- Key idea: Dijkstra (non-negative), 0-1 BFS, Bellman-Ford (negative / k edges), Floyd-Warshall (all pairs, n<=500)
- Cost: O(E log V)
- Practise: 743, 787, 1334

### MST - Minimum spanning tree

- Spot it: connect everything at minimum total cost
- Key idea: Kruskal: cheapest edge that joins two components; Prim for dense graphs
- Cost: O(E log E)
- Practise: 1584, 1135, 1489

### SCC - SCC, bridges, 2-SAT

- Spot it: critical connections, mutual reachability, boolean clauses of two
- Key idea: Tarjan low-link; condense SCCs into a DAG; x and not-x in one SCC means unsatisfiable
- Cost: O(V+E)
- Practise: 1192, 1568

### EULER - Eulerian path

- Spot it: use every edge exactly once
- Key idea: Check degrees, then Hierholzer
- Cost: O(E)
- Practise: 332, 753, 2097

### FLOW - Max flow / matching

- Spot it: assignment with capacities, bipartite pairing, min cut
- Key idea: Model as source-sink network (Dinic); Hopcroft-Karp or Hungarian for matching
- Cost: polynomial
- Practise: 1349, 1820, 2172

## Search

### BACKTRACK - Backtracking

- Spot it: list all subsets/permutations/solutions, n<=20
- Key idea: Choose, recurse, undo; prune early and skip equal siblings after sorting
- Cost: exponential
- Practise: 46, 78, 51

### BRUTE - Complete search / enumeration

- Spot it: tiny limits, or enumerate one variable and solve the rest
- Key idea: Count operations first; fix the hardest variable in a loop
- Cost: by limits
- Practise: 204, 2304

## Dynamic programming

### DP1D - Linear DP

- Spot it: ways or best value along a sequence, choices depend on a few earlier states
- Key idea: dp[i] from earlier dp; define the state in one sentence before coding
- Cost: O(n) or O(n^2)
- Practise: 70, 198, 139

### DPGRID - Grid DP

- Spot it: paths in a matrix, largest square
- Key idea: dp[r][c] from up/left (or previous row)
- Cost: O(nm)
- Practise: 62, 64, 221

### KNAP - Knapsack / subset sum

- Spot it: pick items under a budget, partition, coin change
- Key idea: dp over capacity; iterate capacity downward for 0/1, upward for unlimited; bitset to speed up
- Cost: O(nW)
- Practise: 416, 322, 494

### LIS - Longest increasing subsequence

- Spot it: chains, envelopes, minimum removals to be ordered
- Key idea: tails[] + binary search, or BIT over values
- Cost: O(n log n)
- Practise: 300, 354, 1964

### STRDP - Two-sequence DP (LCS / edit distance)

- Spot it: align, transform or match two strings
- Key idea: dp[i][j] over prefixes of both
- Cost: O(nm)
- Practise: 1143, 72, 10

### INTERVAL - Interval DP

- Spot it: merge or burst adjacent items, answer for a segment
- Key idea: dp[l][r] by increasing length; pick the split or the LAST operation
- Cost: O(n^3)
- Practise: 312, 1039, 1547

### STATEDP - State machine DP

- Spot it: buy/sell stock, cooldown, at most k times, alternating modes
- Key idea: dp[i][mode]; draw the transitions between modes
- Cost: O(n k)
- Practise: 122, 309, 188

### BITDP - Bitmask DP

- Spot it: n<=20, assign or visit each item once
- Key idea: dp[mask] or dp[mask][last]; iterate submasks for partitions
- Cost: O(2^n n)
- Practise: 847, 691, 1125

### DIGIT - Digit DP

- Spot it: count numbers in [L,R] with a digit property
- Key idea: Walk digits with (pos, tight, started, state); answer f(R)-f(L-1)
- Cost: O(digits*states)
- Practise: 233, 902, 1012

### DPOPT - DP optimisation

- Spot it: DP is right but too slow
- Key idea: Monotonic deque, convex hull trick, divide and conquer opt, Knuth, matrix power
- Cost: varies
- Practise: 552, 1696, 1478

## Greedy and construction

### GREEDY - Greedy with exchange argument

- Spot it: a local choice looks safe; maximise count or minimise cost
- Key idea: Sort by the right key, then prove swapping never helps. If you cannot prove it, try DP
- Cost: O(n log n)
- Practise: 55, 134, 621

### INTERVALS - Interval scheduling / sweep line

- Spot it: meetings, overlaps, merge, points covering segments
- Key idea: Sort by start (merge) or end (select); events +1/-1 for max overlap
- Cost: O(n log n)
- Practise: 56, 435, 253

### CONSTRUCT - Constructive

- Spot it: "print any valid answer"
- Key idea: Solve n=1,2,3,4 by hand, find a repeating structure or parity rule
- Cost: usually O(n)
- Practise: 667, 942, 1968

## Math

### BITS - Bit manipulation

- Spot it: XOR, AND, OR, powers of two
- Key idea: Treat each bit independently; x^x=0; x&(x-1) drops the lowest bit
- Cost: O(n * bits)
- Practise: 136, 338, 201

### NUMTH - Number theory

- Spot it: divisors, primes, gcd, modulo
- Key idea: Sieve, factorise to sqrt(n), gcd, fast power, modular inverse, CRT
- Cost: sqrt or n log log n
- Practise: 204, 50, 1979

### COMB - Combinatorics

- Spot it: count the ways, answer modulo 1e9+7, large n
- Key idea: Precompute factorials; count complements; stars and bars; inclusion-exclusion
- Cost: O(n)
- Practise: 62, 96, 1569

### PROB - Probability / expected value / randomised

- Spot it: random picks, expectation, sample from a stream
- Key idea: Linearity of expectation; DP over states; reservoir sampling
- Cost: varies
- Practise: 384, 398, 837

### GAME - Game theory

- Spot it: two players play optimally
- Key idea: Win if some move reaches a losing state; Sprague-Grundy XOR for independent games; minimax DP
- Cost: states*moves
- Practise: 292, 486, 877

### GEOM - Geometry

- Spot it: points, lines, areas, angles
- Key idea: Cross product for orientation, hull, sweep by angle; stay in integers
- Cost: O(n log n)
- Practise: 149, 587, 963

### MATH - Math / formula / pattern finding

- Spot it: huge n, closed form expected
- Key idea: Compute small cases, find the period, invariant or formula
- Cost: O(1) or O(log n)
- Practise: 7, 9, 172

### MATRIXPOW - Linear algebra (matrix power, FFT, Gauss)

- Spot it: linear recurrence with n up to 1e18, convolution, xor basis
- Key idea: Matrix exponentiation; FFT/NTT for convolution; Gaussian elimination
- Cost: k^3 log n
- Practise: 509, 552

## Data structures and design

### RANGE - Fenwick / segment tree / sqrt

- Spot it: queries AND updates interleaved on ranges
- Key idea: BIT for invertible sums; segment tree (lazy) for min/max/assign; Mo or sqrt for offline
- Cost: O(log n)
- Practise: 307, 315, 699

### DESIGN - Data structure design

- Spot it: "implement a class" with operation costs
- Key idea: Combine structures so each operation hits its target (LRU = hash + doubly linked list)
- Cost: per op
- Practise: 146, 380, 155

## Special problem types

### INTERACT - Interactive

- Spot it: you query a hidden object with limited questions
- Key idea: Binary search or information halving; count queries; flush output
- Cost: log queries
- Practise: 374, 278

### CONC - Concurrency

- Spot it: threads must run in order
- Key idea: Semaphores, condition variables; impose a lock order to avoid deadlock
- Cost: -
- Practise: 1114, 1226

### SQL - SQL / Pandas

- Spot it: database problems
- Key idea: Join, GROUP BY + HAVING, window functions (rank, lag, running sum), recursive CTE
- Cost: -
- Practise: 175, 184, 185

### SHELL - Shell script

- Spot it: text processing on the command line
- Key idea: awk, sed, sort, uniq
- Cost: -
- Practise: 192, 195

### JS - JavaScript / language features

- Spot it: closures, promises, debounce, array methods
- Key idea: Know the language runtime: closures, this, event loop
- Cost: -
- Practise: 2620, 2627
