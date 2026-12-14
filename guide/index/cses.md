# CSES

Assigned from the CSES section, refined by title.

Total: 400 problems.

| Pattern | Problems |
|---|---|
| [HASH](#hash) Hash map / set lookup | 1 |
| [PREFIX](#prefix) Prefix sum / difference array | 6 |
| [TWOPTR](#twoptr) Two pointers (opposite or same direction) | 1 |
| [WINDOW](#window) Sliding window | 10 |
| [MATRIX](#matrix) Matrix traversal | 1 |
| [SIM](#sim) Simulation / direct implementation | 22 |
| [STRING](#string) String processing / parsing | 17 |
| [PALIN](#palin) Palindromes | 4 |
| [SORT](#sort) Sort first | 32 |
| [BSANS](#bsans) Binary search on the answer | 1 |
| [TERNARY](#ternary) Ternary search | 1 |
| [DNC](#dnc) Divide and conquer | 2 |
| [MITM](#mitm) Meet in the middle | 1 |
| [STACK](#stack) Stack | 1 |
| [MONO](#mono) Monotonic stack | 4 |
| [HEAP](#heap) Heap / priority queue | 4 |
| [TREE](#tree) Tree DFS / BFS | 16 |
| [BST](#bst) Binary search tree / ordered set | 1 |
| [LCA](#lca) LCA / binary lifting | 1 |
| [GRAPH](#graph) Graph / grid DFS and BFS | 58 |
| [TOPO](#topo) Topological sort / DAG | 1 |
| [DSU](#dsu) Union find | 2 |
| [DIJKSTRA](#dijkstra) Shortest paths | 2 |
| [SCC](#scc) SCC, bridges, 2-SAT | 5 |
| [FLOW](#flow) Max flow / matching | 5 |
| [BRUTE](#brute) Complete search / enumeration | 1 |
| [DP1D](#dp1d) Linear DP | 15 |
| [KNAP](#knap) Knapsack / subset sum | 14 |
| [LIS](#lis) Longest increasing subsequence | 3 |
| [STRDP](#strdp) Two-sequence DP (LCS / edit distance) | 2 |
| [DIGIT](#digit) Digit DP | 2 |
| [DPOPT](#dpopt) DP optimisation | 3 |
| [GREEDY](#greedy) Greedy with exchange argument | 4 |
| [CONSTRUCT](#construct) Constructive | 10 |
| [BITS](#bits) Bit manipulation | 17 |
| [NUMTH](#numth) Number theory | 31 |
| [COMB](#comb) Combinatorics | 19 |
| [PROB](#prob) Probability / expected value / randomised | 4 |
| [GAME](#game) Game theory | 14 |
| [GEOM](#geom) Geometry | 17 |
| [MATH](#math) Math / formula / pattern finding | 6 |
| [MATRIXPOW](#matrixpow) Linear algebra (matrix power, FFT, Gauss) | 4 |
| [RANGE](#range) Fenwick / segment tree / sqrt | 29 |
| [INTERACT](#interact) Interactive | 6 |

## HASH

**Hash map / set lookup.** Key idea: Store what you have passed, keyed so the partner you need is an O(1) lookup.

- 2186 [Special Substrings](https://cses.fi/problemset/task/2186) (Additional Problems I) - prefix map of letter-count differences relative to the first letter

## PREFIX

**Prefix sum / difference array.** Key idea: sum(l..r)=P[r]-P[l-1]; count earlier prefixes in a map; difference array for offline range adds.

- 1643 [Maximum Subarray Sum](https://cses.fi/problemset/task/1643) (Sorting and Searching)
- 1660 [Subarray Sums I](https://cses.fi/problemset/task/1660) (Sorting and Searching)
- 1661 [Subarray Sums II](https://cses.fi/problemset/task/1661) (Sorting and Searching)
- 1644 [Maximum Subarray Sum II](https://cses.fi/problemset/task/1644) (Sorting and Searching)
- 3294 [Subarray Sum Constraints](https://cses.fi/problemset/task/3294) (Additional Problems I)
- 1189 [Food Division](https://cses.fi/problemset/task/1189) (Additional Problems II) - cost is the sum of abs(prefix differences minus their median)

## TWOPTR

**Two pointers (opposite or same direction).** Key idea: Each step proves one end can never be part of a better answer, so move it.

- 3361 [Two Array Average](https://cses.fi/problemset/task/3361) (Additional Problems I) - same trick as above, search prefixes in both arrays for equal difference

## WINDOW

**Sliding window.** Key idea: Grow right, shrink left while invalid; needs validity to be monotone (else use prefix sums). exactly(k)=atMost(k)-atMost(k-1).

- 3220 [Sliding Window Sum](https://cses.fi/problemset/task/3220) (Sliding Window Problems)
- 3221 [Sliding Window Minimum](https://cses.fi/problemset/task/3221) (Sliding Window Problems)
- 3405 [Sliding Window Or](https://cses.fi/problemset/task/3405) (Sliding Window Problems)
- 3222 [Sliding Window Distinct Values](https://cses.fi/problemset/task/3222) (Sliding Window Problems)
- 3224 [Sliding Window Mode](https://cses.fi/problemset/task/3224) (Sliding Window Problems)
- 3219 [Sliding Window Mex](https://cses.fi/problemset/task/3219) (Sliding Window Problems)
- 1076 [Sliding Window Median](https://cses.fi/problemset/task/1076) (Sliding Window Problems)
- 1077 [Sliding Window Cost](https://cses.fi/problemset/task/1077) (Sliding Window Problems)
- 3223 [Sliding Window Inversions](https://cses.fi/problemset/task/3223) (Sliding Window Problems)
- 3227 [Sliding Window Advertisement](https://cses.fi/problemset/task/3227) (Sliding Window Problems)

## MATRIX

**Matrix traversal.** Key idea: Handle layers or boundaries; rotate = transpose + reverse; encode two states in one cell.

- 1110 [Minimal Rotation](https://cses.fi/problemset/task/1110) (String Algorithms)

## SIM

**Simulation / direct implementation.** Key idea: Do exactly what it says; the work is clean state and edge cases. Look for a cycle if steps are huge.

- 1068 [Weird Algorithm](https://cses.fi/problemset/task/1068) (Introductory Problems)
- 1083 [Missing Number](https://cses.fi/problemset/task/1083) (Introductory Problems)
- 1069 [Repetitions](https://cses.fi/problemset/task/1069) (Introductory Problems)
- 1094 [Increasing Array](https://cses.fi/problemset/task/1094) (Introductory Problems)
- 1070 [Permutations](https://cses.fi/problemset/task/1070) (Introductory Problems)
- 1071 [Number Spiral](https://cses.fi/problemset/task/1071) (Introductory Problems)
- 1072 [Two Knights](https://cses.fi/problemset/task/1072) (Introductory Problems)
- 1092 [Two Sets](https://cses.fi/problemset/task/1092) (Introductory Problems)
- 1617 [Bit Strings](https://cses.fi/problemset/task/1617) (Introductory Problems)
- 1618 [Trailing Zeros](https://cses.fi/problemset/task/1618) (Introductory Problems)
- 2205 [Gray Code](https://cses.fi/problemset/task/2205) (Introductory Problems)
- 2165 [Tower of Hanoi](https://cses.fi/problemset/task/2165) (Introductory Problems)
- 1622 [Creating Strings](https://cses.fi/problemset/task/1622) (Introductory Problems)
- 1623 [Apple Division](https://cses.fi/problemset/task/1623) (Introductory Problems)
- 1624 [Chessboard and Queens](https://cses.fi/problemset/task/1624) (Introductory Problems)
- 3419 [Mex Grid Construction](https://cses.fi/problemset/task/3419) (Introductory Problems)
- 3217 [Knight Moves Grid](https://cses.fi/problemset/task/3217) (Introductory Problems)
- 3311 [Grid Coloring I](https://cses.fi/problemset/task/3311) (Introductory Problems)
- 2431 [Digit Queries](https://cses.fi/problemset/task/2431) (Introductory Problems)
- 1743 [String Reorder](https://cses.fi/problemset/task/1743) (Introductory Problems)
- 1625 [Grid Path Description](https://cses.fi/problemset/task/1625) (Introductory Problems)
- 3152 [Bubble Sort Rounds II](https://cses.fi/problemset/task/3152) (Additional Problems I) - after k rounds each a[i] is the minimum of a window heap of size k+1

## STRING

**String processing / parsing.** Key idea: Scan with an explicit state; build output in a list, not by repeated concatenation.

- 1731 [Word Combinations](https://cses.fi/problemset/task/1731) (String Algorithms)
- 1753 [String Matching](https://cses.fi/problemset/task/1753) (String Algorithms)
- 1732 [Finding Borders](https://cses.fi/problemset/task/1732) (String Algorithms)
- 1733 [Finding Periods](https://cses.fi/problemset/task/1733) (String Algorithms)
- 1112 [Required Substring](https://cses.fi/problemset/task/1112) (String Algorithms)
- 2102 [Finding Patterns](https://cses.fi/problemset/task/2102) (String Algorithms)
- 2103 [Counting Patterns](https://cses.fi/problemset/task/2103) (String Algorithms)
- 2104 [Pattern Positions](https://cses.fi/problemset/task/2104) (String Algorithms)
- 2105 [Distinct Substrings](https://cses.fi/problemset/task/2105) (String Algorithms)
- 1149 [Distinct Subsequences](https://cses.fi/problemset/task/1149) (String Algorithms)
- 2106 [Repeating Substring](https://cses.fi/problemset/task/2106) (String Algorithms)
- 2107 [String Functions](https://cses.fi/problemset/task/2107) (String Algorithms)
- 3225 [Inverse Suffix Array](https://cses.fi/problemset/task/3225) (String Algorithms)
- 1113 [String Transform](https://cses.fi/problemset/task/1113) (String Algorithms)
- 2108 [Substring Order I](https://cses.fi/problemset/task/2108) (String Algorithms)
- 2109 [Substring Order II](https://cses.fi/problemset/task/2109) (String Algorithms)
- 2110 [Substring Distribution](https://cses.fi/problemset/task/2110) (String Algorithms)

## PALIN

**Palindromes.** Key idea: Expand around 2n-1 centres, Manacher for O(n), or interval DP.

- 1755 [Palindrome Reorder](https://cses.fi/problemset/task/1755) (Introductory Problems)
- 1111 [Longest Palindrome](https://cses.fi/problemset/task/1111) (String Algorithms)
- 3138 [All Palindromes](https://cses.fi/problemset/task/3138) (String Algorithms)
- 2420 [Palindrome Queries](https://cses.fi/problemset/task/2420) (String Algorithms)

## SORT

**Sort first.** Key idea: After sorting, neighbours are the only candidates; or design a custom comparator.

- 1621 [Distinct Numbers](https://cses.fi/problemset/task/1621) (Sorting and Searching)
- 1084 [Apartments](https://cses.fi/problemset/task/1084) (Sorting and Searching)
- 1090 [Ferris Wheel](https://cses.fi/problemset/task/1090) (Sorting and Searching)
- 1091 [Concert Tickets](https://cses.fi/problemset/task/1091) (Sorting and Searching)
- 1619 [Restaurant Customers](https://cses.fi/problemset/task/1619) (Sorting and Searching)
- 1629 [Movie Festival](https://cses.fi/problemset/task/1629) (Sorting and Searching)
- 1640 [Sum of Two Values](https://cses.fi/problemset/task/1640) (Sorting and Searching)
- 1074 [Stick Lengths](https://cses.fi/problemset/task/1074) (Sorting and Searching)
- 2216 [Collecting Numbers](https://cses.fi/problemset/task/2216) (Sorting and Searching)
- 2217 [Collecting Numbers II](https://cses.fi/problemset/task/2217) (Sorting and Searching)
- 1141 [Playlist](https://cses.fi/problemset/task/1141) (Sorting and Searching)
- 1073 [Towers](https://cses.fi/problemset/task/1073) (Sorting and Searching)
- 1163 [Traffic Lights](https://cses.fi/problemset/task/1163) (Sorting and Searching)
- 3420 [Distinct Values Subarrays](https://cses.fi/problemset/task/3420) (Sorting and Searching)
- 3421 [Distinct Values Subsequences](https://cses.fi/problemset/task/3421) (Sorting and Searching)
- 2162 [Josephus Problem I](https://cses.fi/problemset/task/2162) (Sorting and Searching)
- 2163 [Josephus Problem II](https://cses.fi/problemset/task/2163) (Sorting and Searching)
- 2168 [Nested Ranges Check](https://cses.fi/problemset/task/2168) (Sorting and Searching)
- 2169 [Nested Ranges Count](https://cses.fi/problemset/task/2169) (Sorting and Searching)
- 1164 [Room Allocation](https://cses.fi/problemset/task/1164) (Sorting and Searching)
- 1620 [Factory Machines](https://cses.fi/problemset/task/1620) (Sorting and Searching)
- 1630 [Tasks and Deadlines](https://cses.fi/problemset/task/1630) (Sorting and Searching)
- 1631 [Reading Books](https://cses.fi/problemset/task/1631) (Sorting and Searching)
- 1641 [Sum of Three Values](https://cses.fi/problemset/task/1641) (Sorting and Searching)
- 1642 [Sum of Four Values](https://cses.fi/problemset/task/1642) (Sorting and Searching)
- 1645 [Nearest Smaller Values](https://cses.fi/problemset/task/1645) (Sorting and Searching)
- 1662 [Subarray Divisibility](https://cses.fi/problemset/task/1662) (Sorting and Searching)
- 2428 [Distinct Values Subarrays II](https://cses.fi/problemset/task/2428) (Sorting and Searching)
- 1085 [Array Division](https://cses.fi/problemset/task/1085) (Sorting and Searching)
- 1632 [Movie Festival II](https://cses.fi/problemset/task/1632) (Sorting and Searching)
- 3151 [Bubble Sort Rounds I](https://cses.fi/problemset/task/3151) (Additional Problems I) - rounds = max over elements of original index minus sorted index
- 2414 [List of Sums](https://cses.fi/problemset/task/2414) (Additional Problems I) - smallest sum fixes the second element; remove generated sums from a multiset, try each pairing

## BSANS

**Binary search on the answer.** Key idea: If x works, x+1 works: search x and write check(x).

- 2422 [Multiplication Table](https://cses.fi/problemset/task/2422) (Additional Problems I) - binary search x and count entries <= x row by row

## TERNARY

**Ternary search.** Key idea: Compare two inner points and drop a third; integers: binary search on the slope.

- 3401 [Stick Difference](https://cses.fi/problemset/task/3401) (Additional Problems II) - total cost is convex in the target length: move to the median

## DNC

**Divide and conquer.** Key idea: Solve halves, then combine in linear time (merge sort, CDQ).

- 3307 [Nearest Campsites II](https://cses.fi/problemset/task/3307) (Additional Problems I) - nearest to the left in x with a prefix max over y, repeated for four directions
- 1162 [Sorting Methods](https://cses.fi/problemset/task/1162) (Additional Problems I) - count inversions, LIS, and permutation cycles for the different move types

## MITM

**Meet in the middle.** Key idea: Enumerate each half (2^(n/2)), match with sort or hash.

- 1628 [Meet in the Middle](https://cses.fi/problemset/task/1628) (Advanced Techniques) - subset sums of both halves, count matches with sort

## STACK

**Stack.** Key idea: The most recent unresolved item is on top.

- 3301 [Maximum Average Subarrays](https://cses.fi/problemset/task/3301) (Additional Problems I) - merge stack of blocks while the average does not decrease

## MONO

**Monotonic stack.** Key idea: Pop everything the new element dominates; each pop finalises that element's boundary.

- 1142 [Advertisement](https://cses.fi/problemset/task/1142) (Additional Problems I) - largest rectangle in a histogram
- 1147 [Maximum Building I](https://cses.fi/problemset/task/1147) (Additional Problems I) - largest rectangle of empty cells using column heights
- 2132 [Increasing Array II](https://cses.fi/problemset/task/2132) (Additional Problems II) - offline queries with a monotonic stack and a Fenwick tree
- 1148 [Maximum Building II](https://cses.fi/problemset/task/1148) (Additional Problems II) - count maximal empty rectangles with a histogram stack, then propagate to smaller sizes

## HEAP

**Heap / priority queue.** Key idea: Keep only what can matter in a heap; two heaps for median; lazy deletion.

- 3108 [K Subset Sums I](https://cses.fi/problemset/task/3108) (Additional Problems II) - extend sorted subset sums best-first with a heap
- 3109 [K Subset Sums II](https://cses.fi/problemset/task/3109) (Additional Problems II) - same best-first expansion on subsets of fixed size
- 3159 [Replace with Difference](https://cses.fi/problemset/task/3159) (Additional Problems II) - sort descending and keep differences; search for a way to reach zero (greedy with sign choice)
- 1161 [Stick Divisions](https://cses.fi/problemset/task/1161) (Additional Problems II) - Huffman merging of the two smallest

## TREE

**Tree DFS / BFS.** Key idea: Ask what each node needs from children (return value) and from parent (argument).

- 1674 [Subordinates](https://cses.fi/problemset/task/1674) (Tree Algorithms)
- 1130 [Tree Matching](https://cses.fi/problemset/task/1130) (Tree Algorithms)
- 1131 [Tree Diameter](https://cses.fi/problemset/task/1131) (Tree Algorithms)
- 1132 [Tree Distances I](https://cses.fi/problemset/task/1132) (Tree Algorithms)
- 1133 [Tree Distances II](https://cses.fi/problemset/task/1133) (Tree Algorithms)
- 1687 [Company Queries I](https://cses.fi/problemset/task/1687) (Tree Algorithms)
- 1688 [Company Queries II](https://cses.fi/problemset/task/1688) (Tree Algorithms)
- 1135 [Distance Queries](https://cses.fi/problemset/task/1135) (Tree Algorithms)
- 1136 [Counting Paths](https://cses.fi/problemset/task/1136) (Tree Algorithms)
- 1137 [Subtree Queries](https://cses.fi/problemset/task/1137) (Tree Algorithms)
- 1138 [Path Queries](https://cses.fi/problemset/task/1138) (Tree Algorithms)
- 2134 [Path Queries II](https://cses.fi/problemset/task/2134) (Tree Algorithms)
- 1139 [Distinct Colors](https://cses.fi/problemset/task/1139) (Tree Algorithms)
- 2079 [Finding a Centroid](https://cses.fi/problemset/task/2079) (Tree Algorithms)
- 2080 [Fixed-Length Paths I](https://cses.fi/problemset/task/2080) (Tree Algorithms)
- 2081 [Fixed-Length Paths II](https://cses.fi/problemset/task/2081) (Tree Algorithms)

## BST

**Binary search tree / ordered set.** Key idea: Inorder is sorted; TreeMap/multiset gives predecessor and successor in O(log n).

- 1188 [Bit Inversions](https://cses.fi/problemset/task/1188) (Additional Problems I) - keep a multiset of run boundaries and lengths

## LCA

**LCA / binary lifting.** Key idea: up[k][v] = up[k-1][up[k-1][v]]; dist = d[u]+d[v]-2d[lca]. Euler tour turns subtrees into ranges.

- 1191 [Cyclic Array](https://cses.fi/problemset/task/1191) (Additional Problems I) - two pointers for the next segment start, then binary lifting around the circle

## GRAPH

**Graph / grid DFS and BFS.** Key idea: Visited set; BFS gives shortest unweighted distance; multi-source BFS starts all sources at once; state can be (node, extra).

- 1192 [Counting Rooms](https://cses.fi/problemset/task/1192) (Graph Algorithms)
- 1193 [Labyrinth](https://cses.fi/problemset/task/1193) (Graph Algorithms)
- 1666 [Building Roads](https://cses.fi/problemset/task/1666) (Graph Algorithms)
- 1667 [Message Route](https://cses.fi/problemset/task/1667) (Graph Algorithms)
- 1668 [Building Teams](https://cses.fi/problemset/task/1668) (Graph Algorithms)
- 1669 [Round Trip](https://cses.fi/problemset/task/1669) (Graph Algorithms)
- 1194 [Monsters](https://cses.fi/problemset/task/1194) (Graph Algorithms)
- 1673 [High Score](https://cses.fi/problemset/task/1673) (Graph Algorithms)
- 1195 [Flight Discount](https://cses.fi/problemset/task/1195) (Graph Algorithms)
- 1197 [Cycle Finding](https://cses.fi/problemset/task/1197) (Graph Algorithms)
- 1196 [Flight Routes](https://cses.fi/problemset/task/1196) (Graph Algorithms)
- 1678 [Round Trip II](https://cses.fi/problemset/task/1678) (Graph Algorithms)
- 1679 [Course Schedule](https://cses.fi/problemset/task/1679) (Graph Algorithms)
- 1680 [Longest Flight Route](https://cses.fi/problemset/task/1680) (Graph Algorithms)
- 1202 [Investigation](https://cses.fi/problemset/task/1202) (Graph Algorithms)
- 1750 [Planets Queries I](https://cses.fi/problemset/task/1750) (Graph Algorithms)
- 1160 [Planets Queries II](https://cses.fi/problemset/task/1160) (Graph Algorithms)
- 1751 [Planets Cycles](https://cses.fi/problemset/task/1751) (Graph Algorithms)
- 1675 [Road Reparation](https://cses.fi/problemset/task/1675) (Graph Algorithms)
- 1676 [Road Construction](https://cses.fi/problemset/task/1676) (Graph Algorithms)
- 1682 [Flight Routes Check](https://cses.fi/problemset/task/1682) (Graph Algorithms)
- 1683 [Planets and Kingdoms](https://cses.fi/problemset/task/1683) (Graph Algorithms)
- 1684 [Giant Pizza](https://cses.fi/problemset/task/1684) (Graph Algorithms)
- 1691 [Mail Delivery](https://cses.fi/problemset/task/1691) (Graph Algorithms)
- 1692 [De Bruijn Sequence](https://cses.fi/problemset/task/1692) (Graph Algorithms)
- 1693 [Teleporters Path](https://cses.fi/problemset/task/1693) (Graph Algorithms)
- 1690 [Hamiltonian Flights](https://cses.fi/problemset/task/1690) (Graph Algorithms)
- 1689 [Knight's Tour](https://cses.fi/problemset/task/1689) (Graph Algorithms)
- 1694 [Download Speed](https://cses.fi/problemset/task/1694) (Graph Algorithms)
- 1695 [Police Chase](https://cses.fi/problemset/task/1695) (Graph Algorithms)
- 1696 [School Dance](https://cses.fi/problemset/task/1696) (Graph Algorithms)
- 1711 [Distinct Routes](https://cses.fi/problemset/task/1711) (Graph Algorithms)
- 3303 [Nearest Shops](https://cses.fi/problemset/task/3303) (Advanced Graph Problems)
- 1134 [Prüfer Code](https://cses.fi/problemset/task/1134) (Advanced Graph Problems)
- 1702 [Tree Traversals](https://cses.fi/problemset/task/1702) (Advanced Graph Problems)
- 1757 [Course Schedule II](https://cses.fi/problemset/task/1757) (Advanced Graph Problems)
- 1756 [Acyclic Graph Edges](https://cses.fi/problemset/task/1756) (Advanced Graph Problems)
- 2177 [Strongly Connected Edges](https://cses.fi/problemset/task/2177) (Advanced Graph Problems)
- 2179 [Even Outdegree Edges](https://cses.fi/problemset/task/2179) (Advanced Graph Problems)
- 1707 [Graph Girth](https://cses.fi/problemset/task/1707) (Advanced Graph Problems)
- 3357 [Fixed Length Walk Queries](https://cses.fi/problemset/task/3357) (Advanced Graph Problems)
- 3111 [Transfer Speeds Sum](https://cses.fi/problemset/task/3111) (Advanced Graph Problems)
- 3407 [MST Edge Check](https://cses.fi/problemset/task/3407) (Advanced Graph Problems)
- 3408 [MST Edge Set Check](https://cses.fi/problemset/task/3408) (Advanced Graph Problems)
- 3409 [MST Edge Cost](https://cses.fi/problemset/task/3409) (Advanced Graph Problems)
- 1677 [Network Breakdown](https://cses.fi/problemset/task/1677) (Advanced Graph Problems)
- 1700 [Tree Isomorphism I](https://cses.fi/problemset/task/1700) (Advanced Graph Problems)
- 1701 [Tree Isomorphism II](https://cses.fi/problemset/task/1701) (Advanced Graph Problems)
- 1699 [Flight Route Requests](https://cses.fi/problemset/task/1699) (Advanced Graph Problems)
- 1703 [Critical Cities](https://cses.fi/problemset/task/1703) (Advanced Graph Problems)
- 1203 [Visiting Cities](https://cses.fi/problemset/task/1203) (Advanced Graph Problems)
- 3308 [Graph Coloring](https://cses.fi/problemset/task/3308) (Advanced Graph Problems)
- 3158 [Bus Companies](https://cses.fi/problemset/task/3158) (Advanced Graph Problems)
- 3358 [Split into Two Paths](https://cses.fi/problemset/task/3358) (Advanced Graph Problems)
- 1704 [Network Renovation](https://cses.fi/problemset/task/1704) (Advanced Graph Problems)
- 1705 [Forbidden Cities](https://cses.fi/problemset/task/1705) (Advanced Graph Problems)
- 1752 [Creating Offices](https://cses.fi/problemset/task/1752) (Advanced Graph Problems)
- 1685 [New Flight Routes](https://cses.fi/problemset/task/1685) (Advanced Graph Problems)

## TOPO

**Topological sort / DAG.** Key idea: Repeatedly remove in-degree 0; leftover means a cycle. Longest path on a DAG is DP in that order.

- 2138 [Reachable Nodes](https://cses.fi/problemset/task/2138) (Advanced Techniques) - condense the DAG order and OR reachability bitsets

## DSU

**Union find.** Key idea: Path compression + union by size; reverse time to turn deletions into unions.

- 2101 [New Roads Queries](https://cses.fi/problemset/task/2101) (Advanced Techniques) - union by rank without path compression (or parallel binary search); query max edge time on the path
- 2133 [Dynamic Connectivity](https://cses.fi/problemset/task/2133) (Advanced Techniques) - offline: segment tree over time with a rollback DSU

## DIJKSTRA

**Shortest paths.** Key idea: Dijkstra (non-negative), 0-1 BFS, Bellman-Ford (negative / k edges), Floyd-Warshall (all pairs, n<=500).

- 1671 [Shortest Routes I](https://cses.fi/problemset/task/1671) (Graph Algorithms)
- 1672 [Shortest Routes II](https://cses.fi/problemset/task/1672) (Graph Algorithms)

## SCC

**SCC, bridges, 2-SAT.** Key idea: Tarjan low-link; condense SCCs into a DAG; x and not-x in one SCC means unsatisfiable.

- 2143 [Reachability Queries](https://cses.fi/problemset/task/2143) (Advanced Techniques) - condense SCCs, then OR bitsets in reverse topological order
- 2076 [Necessary Roads](https://cses.fi/problemset/task/2076) (Advanced Techniques) - bridges with low-link
- 2077 [Necessary Cities](https://cses.fi/problemset/task/2077) (Advanced Techniques) - articulation points with low-link
- 3312 [Grid Coloring II](https://cses.fi/problemset/task/3312) (Additional Problems II) - each cell has two allowed letters: 2-SAT
- 2402 [Two Stacks Sorting](https://cses.fi/problemset/task/2402) (Additional Problems II) - conflicts between elements form a graph that must be bipartite; check by 2-colouring with a DSU

## FLOW

**Max flow / matching.** Key idea: Model as source-sink network (Dinic); Hopcroft-Karp or Hungarian for matching.

- 2121 [Parcel Delivery](https://cses.fi/problemset/task/2121) (Advanced Techniques) - min cost flow with k units
- 2129 [Task Assignment](https://cses.fi/problemset/task/2129) (Advanced Techniques) - Hungarian algorithm or min cost flow
- 2130 [Distinct Routes II](https://cses.fi/problemset/task/2130) (Advanced Techniques) - min cost flow with unit capacities, then decompose k paths
- 2432 [Grid Puzzle I](https://cses.fi/problemset/task/2432) (Additional Problems II) - bipartite rows to columns max flow with demanded degrees
- 2131 [Grid Puzzle II](https://cses.fi/problemset/task/2131) (Additional Problems II) - min cost max flow over rows and columns

## BRUTE

**Complete search / enumeration.** Key idea: Count operations first; fix the hardest variable in a loop.

- 3425 [Same Sum Subsets](https://cses.fi/problemset/task/3425) (Additional Problems II) - pigeonhole: random subsets collide quickly, store sum to mask

## DP1D

**Linear DP.** Key idea: dp[i] from earlier dp; define the state in one sentence before coding.

- 1637 [Removing Digits](https://cses.fi/problemset/task/1637) (Dynamic Programming)
- 1638 [Grid Paths I](https://cses.fi/problemset/task/1638) (Dynamic Programming)
- 1158 [Book Shop](https://cses.fi/problemset/task/1158) (Dynamic Programming)
- 1746 [Array Description](https://cses.fi/problemset/task/1746) (Dynamic Programming)
- 2413 [Counting Towers](https://cses.fi/problemset/task/2413) (Dynamic Programming)
- 1744 [Rectangle Cutting](https://cses.fi/problemset/task/1744) (Dynamic Programming)
- 3359 [Minimal Grid Path](https://cses.fi/problemset/task/3359) (Dynamic Programming)
- 1745 [Money Sums](https://cses.fi/problemset/task/1745) (Dynamic Programming)
- 1093 [Two Sets II](https://cses.fi/problemset/task/1093) (Dynamic Programming)
- 3314 [Mountain Range](https://cses.fi/problemset/task/3314) (Dynamic Programming)
- 1140 [Projects](https://cses.fi/problemset/task/1140) (Dynamic Programming)
- 1653 [Elevator Rides](https://cses.fi/problemset/task/1653) (Dynamic Programming)
- 2181 [Counting Tilings](https://cses.fi/problemset/task/2181) (Dynamic Programming)
- 2220 [Counting Numbers](https://cses.fi/problemset/task/2220) (Dynamic Programming)
- 3190 [Distinct Values Splits](https://cses.fi/problemset/task/3190) (Additional Problems I) - dp over cuts with a window start where all values stay distinct, using prefix sums

## KNAP

**Knapsack / subset sum.** Key idea: dp over capacity; iterate capacity downward for 0/1, upward for unlimited; bitset to speed up.

- 1754 [Coin Piles](https://cses.fi/problemset/task/1754) (Introductory Problems)
- 2183 [Missing Coin Sum](https://cses.fi/problemset/task/2183) (Sorting and Searching)
- 1634 [Minimizing Coins](https://cses.fi/problemset/task/1634) (Dynamic Programming)
- 1635 [Coin Combinations I](https://cses.fi/problemset/task/1635) (Dynamic Programming)
- 1636 [Coin Combinations II](https://cses.fi/problemset/task/1636) (Dynamic Programming)
- 1686 [Coin Collector](https://cses.fi/problemset/task/1686) (Graph Algorithms)
- 3114 [Tree Coin Collecting I](https://cses.fi/problemset/task/3114) (Advanced Graph Problems)
- 3149 [Tree Coin Collecting II](https://cses.fi/problemset/task/3149) (Advanced Graph Problems)
- 3302 [Subsets with Fixed Average](https://cses.fi/problemset/task/3302) (Additional Problems I) - subtract the target from every value and count subsets with sum zero
- 1706 [School Excursion](https://cses.fi/problemset/task/1706) (Additional Problems II) - DSU gives component sizes, then bitset subset sum
- 1709 [Coin Grid](https://cses.fi/problemset/task/1709) (Additional Problems II)
- 2180 [Coin Arrangement](https://cses.fi/problemset/task/2180) (Additional Problems II)
- 1159 [Book Shop II](https://cses.fi/problemset/task/1159) (Additional Problems II) - split each count into powers of two, then 0/1 knapsack
- 1665 [Coding Company](https://cses.fi/problemset/task/1665) (Additional Problems II) - sort skills, DP over open teams and accumulated difference

## LIS

**Longest increasing subsequence.** Key idea: tails[] + binary search, or BIT over values.

- 1145 [Increasing Subsequence](https://cses.fi/problemset/task/1145) (Dynamic Programming)
- 1748 [Increasing Subsequence II](https://cses.fi/problemset/task/1748) (Dynamic Programming)
- 3404 [Permutation Subsequence](https://cses.fi/problemset/task/3404) (Additional Problems I) - map values to positions, then longest increasing subsequence with duplicates in reverse order

## STRDP

**Two-sequence DP (LCS / edit distance).** Key idea: dp[i][j] over prefixes of both.

- 1639 [Edit Distance](https://cses.fi/problemset/task/1639) (Dynamic Programming)
- 3403 [Longest Common Subsequence](https://cses.fi/problemset/task/3403) (Dynamic Programming)

## DIGIT

**Digit DP.** Key idea: Walk digits with (pos, tight, started, state); answer f(R)-f(L-1).

- 1086 [Writing Numbers](https://cses.fi/problemset/task/1086) (Additional Problems I) - binary search n using the digit-count of 1 up to n
- 2174 [Removing Digits II](https://cses.fi/problemset/task/2174) (Additional Problems II) - memoised DP on (suffix value, largest digit of prefix) returning steps and remainder

## DPOPT

**DP optimisation.** Key idea: Monotonic deque, convex hull trick, divide and conquer opt, Knuth, matrix power.

- 2086 [Subarray Squares](https://cses.fi/problemset/task/2086) (Advanced Techniques) - partition DP with convex hull trick or divide and conquer optimisation
- 2087 [Houses and Schools](https://cses.fi/problemset/task/2087) (Advanced Techniques) - weighted 1D k-median DP with divide and conquer optimisation
- 2088 [Knuth Division](https://cses.fi/problemset/task/2088) (Advanced Techniques) - interval DP with Knuth optimisation

## GREEDY

**Greedy with exchange argument.** Key idea: Sort by the right key, then prove swapping never helps. If you cannot prove it, try DP.

- 1087 [Shortest Subsequence](https://cses.fi/problemset/task/1087) (Additional Problems I) - each time all 4 letters have appeared, output the last one completed
- 1747 [Pyramid Array](https://cses.fi/problemset/task/1747) (Additional Problems I) - move largest values outward; count larger elements on each side with a BIT, add the smaller
- 2426 [Programmers and Artists](https://cses.fi/problemset/task/2426) (Additional Problems II) - sort by x-y and keep the best a and b on each side with two heaps
- 3402 [Minimum Cost Pairs](https://cses.fi/problemset/task/3402) (Additional Problems II) - sorted array: choose k adjacent pairs with DP or the exchange-heap trick

## CONSTRUCT

**Constructive.** Key idea: Solve n=1,2,3,4 by hand, find a repeating structure or parity rule.

- 2214 [Inverse Inversions](https://cses.fi/problemset/task/2214) (Construction Problems)
- 2215 [Monotone Subsequences](https://cses.fi/problemset/task/2215) (Construction Problems)
- 3422 [Third Permutation](https://cses.fi/problemset/task/3422) (Construction Problems)
- 1697 [Chess Tournament](https://cses.fi/problemset/task/1697) (Construction Problems)
- 3424 [Distinct Sums Grid](https://cses.fi/problemset/task/3424) (Construction Problems)
- 2423 [Filling Trominos](https://cses.fi/problemset/task/2423) (Construction Problems)
- 2418 [Grid Path Construction](https://cses.fi/problemset/task/2418) (Construction Problems)
- 3175 [Beautiful Permutation II](https://cses.fi/problemset/task/3175) (Additional Problems I) - search small n by brute force and append a repeating block of 5
- 1698 [Swap Round Sorting](https://cses.fi/problemset/task/1698) (Additional Problems II) - each permutation cycle splits into two reversals, so at most 2 rounds
- 2430 [Binary Subsequences](https://cses.fi/problemset/task/2430) (Additional Problems II) - apply the Euclidean algorithm to the counts of 0 and 1, pick a coprime split

## BITS

**Bit manipulation.** Key idea: Treat each bit independently; x^x=0; x&(x-1) drops the lowest bit.

- 2136 [Hamming Distance](https://cses.fi/problemset/task/2136) (Advanced Techniques) - store rows as integers and popcount the XOR of every pair
- 3360 [Corner Subgrid Check](https://cses.fi/problemset/task/3360) (Advanced Techniques) - for each row pair AND the bitsets; two common columns form a rectangle
- 2137 [Corner Subgrid Count](https://cses.fi/problemset/task/2137) (Advanced Techniques) - popcount of row AND = k, add k(k-1)/2
- 2074 [Reversals and Sums](https://cses.fi/problemset/task/2074) (Advanced Techniques)
- 3426 [Sliding Window Xor](https://cses.fi/problemset/task/3426) (Sliding Window Problems)
- 1146 [Counting Bits](https://cses.fi/problemset/task/1146) (Bitwise Operations)
- 1655 [Maximum Xor Subarray](https://cses.fi/problemset/task/1655) (Bitwise Operations)
- 3191 [Maximum Xor Subset](https://cses.fi/problemset/task/3191) (Bitwise Operations)
- 3211 [Number of Subset Xors](https://cses.fi/problemset/task/3211) (Bitwise Operations)
- 3192 [K Subset Xors](https://cses.fi/problemset/task/3192) (Bitwise Operations)
- 3233 [All Subarray Xors](https://cses.fi/problemset/task/3233) (Bitwise Operations)
- 2419 [Xor Pyramid Peak](https://cses.fi/problemset/task/2419) (Bitwise Operations)
- 3194 [Xor Pyramid Diagonal](https://cses.fi/problemset/task/3194) (Bitwise Operations)
- 3195 [Xor Pyramid Row](https://cses.fi/problemset/task/3195) (Bitwise Operations)
- 1654 [SOS Bit Problem](https://cses.fi/problemset/task/1654) (Bitwise Operations)
- 3141 [And Subset Count](https://cses.fi/problemset/task/3141) (Bitwise Operations)
- 3193 [Square Subsets](https://cses.fi/problemset/task/3193) (Additional Problems I) - XOR basis over prime parity vectors: 2^(n-rank) subsets

## NUMTH

**Number theory.** Key idea: Sieve, factorise to sqrt(n), gcd, fast power, modular inverse, CRT.

- 2164 [Josephus Queries](https://cses.fi/problemset/task/2164) (Mathematics)
- 1095 [Exponentiation](https://cses.fi/problemset/task/1095) (Mathematics)
- 1712 [Exponentiation II](https://cses.fi/problemset/task/1712) (Mathematics)
- 1713 [Counting Divisors](https://cses.fi/problemset/task/1713) (Mathematics)
- 1081 [Common Divisors](https://cses.fi/problemset/task/1081) (Mathematics)
- 1082 [Sum of Divisors](https://cses.fi/problemset/task/1082) (Mathematics)
- 2182 [Divisor Analysis](https://cses.fi/problemset/task/2182) (Mathematics)
- 2185 [Prime Multiples](https://cses.fi/problemset/task/2185) (Mathematics)
- 2417 [Counting Coprime Pairs](https://cses.fi/problemset/task/2417) (Mathematics)
- 3396 [Next Prime](https://cses.fi/problemset/task/3396) (Mathematics)
- 1079 [Binomial Coefficients](https://cses.fi/problemset/task/1079) (Mathematics)
- 1715 [Creating Strings II](https://cses.fi/problemset/task/1715) (Mathematics)
- 1716 [Distributing Apples](https://cses.fi/problemset/task/1716) (Mathematics)
- 1717 [Christmas Party](https://cses.fi/problemset/task/1717) (Mathematics)
- 3397 [Permutation Order](https://cses.fi/problemset/task/3397) (Mathematics)
- 3398 [Permutation Rounds](https://cses.fi/problemset/task/3398) (Mathematics)
- 2064 [Bracket Sequences I](https://cses.fi/problemset/task/2064) (Mathematics)
- 2187 [Bracket Sequences II](https://cses.fi/problemset/task/2187) (Mathematics)
- 2209 [Counting Necklaces](https://cses.fi/problemset/task/2209) (Mathematics)
- 2210 [Counting Grids](https://cses.fi/problemset/task/2210) (Mathematics)
- 1722 [Fibonacci Numbers](https://cses.fi/problemset/task/1722) (Mathematics)
- 1723 [Graph Paths I](https://cses.fi/problemset/task/1723) (Mathematics)
- 1724 [Graph Paths II](https://cses.fi/problemset/task/1724) (Mathematics)
- 3154 [System of Linear Equations](https://cses.fi/problemset/task/3154) (Mathematics)
- 3355 [Sum of Four Squares](https://cses.fi/problemset/task/3355) (Mathematics)
- 3406 [Triangle Number Sums](https://cses.fi/problemset/task/3406) (Mathematics)
- 1726 [Moving Robots](https://cses.fi/problemset/task/1726) (Mathematics)
- 1727 [Candy Lottery](https://cses.fi/problemset/task/1727) (Mathematics)
- 3423 [Permutation Prime Sums](https://cses.fi/problemset/task/3423) (Construction Problems)
- 3169 [Counting LCM Arrays](https://cses.fi/problemset/task/3169) (Additional Problems I)
- 3161 [GCD Subsets](https://cses.fi/problemset/task/3161) (Additional Problems II)

## COMB

**Combinatorics.** Key idea: Precompute factorials; count complements; stars and bars; inclusion-exclusion.

- 2078 [Eulerian Subgraphs](https://cses.fi/problemset/task/2078) (Advanced Techniques) - answer is 2^(m-n+components)
- 3413 [Filled Subgrid Count I](https://cses.fi/problemset/task/3413) (Counting Problems)
- 3414 [Filled Subgrid Count II](https://cses.fi/problemset/task/3414) (Counting Problems)
- 3415 [All Letter Subgrid Count I](https://cses.fi/problemset/task/3415) (Counting Problems)
- 3416 [All Letter Subgrid Count II](https://cses.fi/problemset/task/3416) (Counting Problems)
- 3417 [Border Subgrid Count I](https://cses.fi/problemset/task/3417) (Counting Problems)
- 3418 [Border Subgrid Count II](https://cses.fi/problemset/task/3418) (Counting Problems)
- 1080 [Empty String](https://cses.fi/problemset/task/1080) (Counting Problems)
- 2229 [Permutation Inversions](https://cses.fi/problemset/task/2229) (Counting Problems)
- 2176 [Counting Bishops](https://cses.fi/problemset/task/2176) (Counting Problems)
- 2228 [Counting Sequences](https://cses.fi/problemset/task/2228) (Counting Problems)
- 1078 [Grid Paths II](https://cses.fi/problemset/task/1078) (Counting Problems)
- 1075 [Counting Permutations](https://cses.fi/problemset/task/1075) (Counting Problems)
- 2429 [Grid Completion](https://cses.fi/problemset/task/2429) (Counting Problems)
- 2421 [Counting Reorders](https://cses.fi/problemset/task/2421) (Counting Problems)
- 3232 [Tournament Graph Distribution](https://cses.fi/problemset/task/3232) (Counting Problems)
- 3157 [Collecting Numbers Distribution](https://cses.fi/problemset/task/3157) (Counting Problems)
- 2415 [Functional Graph Distribution](https://cses.fi/problemset/task/2415) (Counting Problems)
- 3150 [Distinct Values Sum](https://cses.fi/problemset/task/3150) (Additional Problems I) - each element counts in (i - previous occurrence) * (n - i) subarrays

## PROB

**Probability / expected value / randomised.** Key idea: Linearity of expectation; DP over states; reservoir sampling.

- 1633 [Dice Combinations](https://cses.fi/problemset/task/1633) (Dynamic Programming)
- 1096 [Throwing Dice](https://cses.fi/problemset/task/1096) (Mathematics)
- 1725 [Dice Probability](https://cses.fi/problemset/task/1725) (Mathematics)
- 1728 [Inversion Probability](https://cses.fi/problemset/task/1728) (Mathematics)

## GAME

**Game theory.** Key idea: Win if some move reaches a losing state; Sprague-Grundy XOR for independent games; minimax DP.

- 3399 [Raab Game I](https://cses.fi/problemset/task/3399) (Introductory Problems)
- 1097 [Removal Game](https://cses.fi/problemset/task/1097) (Dynamic Programming)
- 1681 [Game Routes](https://cses.fi/problemset/task/1681) (Graph Algorithms)
- 1729 [Stick Game](https://cses.fi/problemset/task/1729) (Mathematics)
- 1730 [Nim Game I](https://cses.fi/problemset/task/1730) (Mathematics)
- 1098 [Nim Game II](https://cses.fi/problemset/task/1098) (Mathematics)
- 1099 [Stair Game](https://cses.fi/problemset/task/1099) (Mathematics)
- 2207 [Grundy's Game](https://cses.fi/problemset/task/2207) (Mathematics)
- 2208 [Another Game](https://cses.fi/problemset/task/2208) (Mathematics)
- 2084 [Monster Game I](https://cses.fi/problemset/task/2084) (Advanced Techniques)
- 2085 [Monster Game II](https://cses.fi/problemset/task/2085) (Advanced Techniques)
- 3400 [Raab Game II](https://cses.fi/problemset/task/3400) (Counting Problems)
- 1670 [Swap Game](https://cses.fi/problemset/task/1670) (Additional Problems I)
- 2427 [Letter Pair Move Game](https://cses.fi/problemset/task/2427) (Additional Problems I)

## GEOM

**Geometry.** Key idea: Cross product for orientation, hull, sweep by angle; stay in integers.

- 2189 [Point Location Test](https://cses.fi/problemset/task/2189) (Geometry)
- 2190 [Line Segment Intersection](https://cses.fi/problemset/task/2190) (Geometry)
- 2191 [Polygon Area](https://cses.fi/problemset/task/2191) (Geometry)
- 2192 [Point in Polygon](https://cses.fi/problemset/task/2192) (Geometry)
- 2193 [Polygon Lattice Points](https://cses.fi/problemset/task/2193) (Geometry)
- 2194 [Minimum Euclidean Distance](https://cses.fi/problemset/task/2194) (Geometry)
- 2195 [Convex Hull](https://cses.fi/problemset/task/2195) (Geometry)
- 3410 [Maximum Manhattan Distances](https://cses.fi/problemset/task/3410) (Geometry)
- 3411 [All Manhattan Distances](https://cses.fi/problemset/task/3411) (Geometry)
- 1740 [Intersection Points](https://cses.fi/problemset/task/1740) (Geometry)
- 3427 [Line Segments Trace I](https://cses.fi/problemset/task/3427) (Geometry)
- 3428 [Line Segments Trace II](https://cses.fi/problemset/task/3428) (Geometry)
- 3429 [Lines and Queries I](https://cses.fi/problemset/task/3429) (Geometry)
- 3430 [Lines and Queries II](https://cses.fi/problemset/task/3430) (Geometry)
- 1741 [Area of Rectangles](https://cses.fi/problemset/task/1741) (Geometry)
- 1742 [Robot Path](https://cses.fi/problemset/task/1742) (Geometry)
- 3306 [Nearest Campsites I](https://cses.fi/problemset/task/3306) (Additional Problems I) - rotate to (x+y, x-y) or run multi-source BFS for nearest Manhattan distance

## MATH

**Math / formula / pattern finding.** Key idea: Compute small cases, find the period, invariant or formula.

- 3213 [Water Containers Moves](https://cses.fi/problemset/task/3213) (Additional Problems I) - possible iff x is a multiple of gcd(a,b) and fits; simulate pouring
- 3214 [Water Containers Queries](https://cses.fi/problemset/task/3214) (Additional Problems I) - as above, choose the cheaper pouring direction and count water moved
- 2425 [Stack Weights](https://cses.fi/problemset/task/2425) (Additional Problems I) - compare sorted prefix sums in both directions to decide the heavier side
- 3215 [Bouncing Ball Steps](https://cses.fi/problemset/task/3215) (Additional Problems II) - unfold reflections with period 2(n-1)
- 3216 [Bouncing Ball Cycle](https://cses.fi/problemset/task/3216) (Additional Problems II) - period per axis, combine with lcm and count repeated cells on the diagonal paths
- 3218 [Knight Moves Queries](https://cses.fi/problemset/task/3218) (Additional Problems II) - closed formula for small and far cells, BFS a small board for exceptions

## MATRIXPOW

**Linear algebra (matrix power, FFT, Gauss).** Key idea: Matrix exponentiation; FFT/NTT for convolution; Gaussian elimination.

- 2111 [Apples and Bananas](https://cses.fi/problemset/task/2111) (Advanced Techniques) - FFT: convolve the two frequency arrays
- 2112 [One Bit Positions](https://cses.fi/problemset/task/2112) (Advanced Techniques) - FFT of prefix-count frequencies with their reverse
- 2113 [Signal Processing](https://cses.fi/problemset/task/2113) (Advanced Techniques) - FFT convolution with one array reversed
- 2115 [Bit Substrings](https://cses.fi/problemset/task/2115) (Additional Problems II) - FFT on frequencies of prefix ones-counts

## RANGE

**Fenwick / segment tree / sqrt.** Key idea: BIT for invertible sums; segment tree (lazy) for min/max/assign; Mo or sqrt for offline.

- 1646 [Static Range Sum Queries](https://cses.fi/problemset/task/1646) (Range Queries)
- 1647 [Static Range Minimum Queries](https://cses.fi/problemset/task/1647) (Range Queries)
- 1648 [Dynamic Range Sum Queries](https://cses.fi/problemset/task/1648) (Range Queries)
- 1649 [Dynamic Range Minimum Queries](https://cses.fi/problemset/task/1649) (Range Queries)
- 1650 [Range Xor Queries](https://cses.fi/problemset/task/1650) (Range Queries)
- 1651 [Range Update Queries](https://cses.fi/problemset/task/1651) (Range Queries)
- 1652 [Forest Queries](https://cses.fi/problemset/task/1652) (Range Queries)
- 1143 [Hotel Queries](https://cses.fi/problemset/task/1143) (Range Queries)
- 1749 [List Removals](https://cses.fi/problemset/task/1749) (Range Queries)
- 1144 [Salary Queries](https://cses.fi/problemset/task/1144) (Range Queries)
- 2166 [Prefix Sum Queries](https://cses.fi/problemset/task/2166) (Range Queries)
- 2206 [Pizzeria Queries](https://cses.fi/problemset/task/2206) (Range Queries)
- 3304 [Visible Buildings Queries](https://cses.fi/problemset/task/3304) (Range Queries)
- 3163 [Range Interval Queries](https://cses.fi/problemset/task/3163) (Range Queries)
- 1190 [Subarray Sum Queries](https://cses.fi/problemset/task/1190) (Range Queries)
- 3226 [Subarray Sum Queries II](https://cses.fi/problemset/task/3226) (Range Queries)
- 1734 [Distinct Values Queries](https://cses.fi/problemset/task/1734) (Range Queries)
- 3356 [Distinct Values Queries II](https://cses.fi/problemset/task/3356) (Range Queries)
- 2416 [Increasing Array Queries](https://cses.fi/problemset/task/2416) (Range Queries)
- 1664 [Movie Festival Queries](https://cses.fi/problemset/task/1664) (Range Queries)
- 1739 [Forest Queries II](https://cses.fi/problemset/task/1739) (Range Queries)
- 1735 [Range Updates and Sums](https://cses.fi/problemset/task/1735) (Range Queries)
- 1736 [Polynomial Queries](https://cses.fi/problemset/task/1736) (Range Queries)
- 1737 [Range Queries and Copies](https://cses.fi/problemset/task/1737) (Range Queries)
- 2184 [Missing Coin Sum Queries](https://cses.fi/problemset/task/2184) (Range Queries)
- 2072 [Cut and Paste](https://cses.fi/problemset/task/2072) (Advanced Techniques) - implicit treap: split and concatenate
- 2073 [Substring Reversals](https://cses.fi/problemset/task/2073) (Advanced Techniques) - implicit treap with a lazy reverse flag
- 2075 [Reversal Sorting](https://cses.fi/problemset/task/2075) (Additional Problems II) - implicit treap; move value i to position i with one reversal each
- 1157 [Mex Grid Queries](https://cses.fi/problemset/task/1157) (Additional Problems II) - keep a set of used values per row and column with bitsets for the mex

## INTERACT

**Interactive.** Key idea: Binary search or information halving; count queries; flush output.

- 3112 [Hidden Integer](https://cses.fi/problemset/task/3112) (Interactive Problems)
- 3139 [Hidden Permutation](https://cses.fi/problemset/task/3139) (Interactive Problems)
- 3305 [K-th Highest Score](https://cses.fi/problemset/task/3305) (Interactive Problems)
- 3228 [Permuted Binary Strings](https://cses.fi/problemset/task/3228) (Interactive Problems)
- 3273 [Colored Chairs](https://cses.fi/problemset/task/3273) (Interactive Problems)
- 3140 [Inversion Sorting](https://cses.fi/problemset/task/3140) (Interactive Problems)
