# Problem patterns

Every public problem from LeetCode, Codeforces, AtCoder and CSES, filed under one primary pattern.

- [guide.html](guide.html): the visual guide, with tracks for algorithms, system design, CTF, DevOps, networking, Linux, low level and databases (open in a browser; works offline). Rebuild with `python build-guide.py` after `build.py` (`--full` also embeds your local course notes and books); sources are in web/. `python links.py` rechecks the reading links, `python templates.py` tests the code templates, `python check-snippets.py` checks the other code
- [patterns.md](patterns.md): the patterns, how to spot each, and the key idea
- [index/leetcode.md](index/leetcode.md), [index/codeforces.md](index/codeforces.md), [index/atcoder.md](index/atcoder.md), [index/cses.md](index/cses.md): every problem by pattern

## How far to trust it

Snapshot: 2026-12-14.

| Site | Problems | Uncategorized | How assigned | Trust |
|---|---|---|---|---|
| LeetCode | @LC_T | @LC_U | official topic tags, title rules, hand fixes | good for a study list; some are wrong |
| Codeforces | @CF_T | @CF_U | official tags, which are broad | rough first guess |
| AtCoder | @AC_T | @AC_U | titles only (no tags exist) | weak; most are not classified |
| CSES | @CS_T | @CS_U | section, title, hand fixes | good |

- The problems were not read one by one. Only newly added untagged LeetCode problems and mixed CSES sections got hand-written ideas.
- For most problems the key idea is the pattern's key idea, shown at the top of its section.
- One problem often needs two or three patterns; only one is listed.
- LeetCode leftovers are premium problems with no public statement. Codeforces leftovers have no technique tag. AtCoder "Uncategorized" means not classified, not patternless.
- Other sites (HackerRank, SPOJ, Codewars and so on) are not indexed. The decision tree still applies to them.

## Decision tree

Start at question 0. Take the first branch that fits. Codes refer to patterns.md.

```
0. What is the input or task?
|
+-- SQL tables ............................. SQL
+-- shell / threads / JS features .......... SHELL, CONC, JS
+-- "design a class" ....................... DESIGN
+-- you query a hidden value ............... INTERACT
+-- linked list ............................ go to 1
+-- tree ................................... go to 2
+-- matrix to rotate or walk ............... MATRIX
+-- graph or grid of cells ................. go to 3
+-- string(s) .............................. go to 4
+-- array / sequence ....................... go to 5
+-- a number or a few numbers .............. go to 7
+-- points / lines / shapes ................ GEOM (only intervals: INTERVALS)
+-- two players take turns ................. GAME

1. Linked list
   +-- cycle, middle, n-th from end ........ FASTSLOW
   +-- reverse, reorder, merge ............. LIST (merge k lists: HEAP)

2. Tree
   +-- it is a binary search tree .......... BST
   +-- many ancestor or path queries ....... LCA
   +-- best value / count over subsets ..... TREEDP
   +-- depth, traversal, build, compare .... TREE
   +-- subtree updates and queries ......... RANGE (on the Euler tour)

3. Graph or grid
   +-- ordering with prerequisites ......... TOPO
   +-- minimum cost or steps
   |     +-- every step costs 1 ............ GRAPH (BFS)
   |     +-- weights ....................... DIJKSTRA
   |     +-- connect all nodes cheaply ..... MST
   |     +-- grid, moves only right/down ... DPGRID
   +-- are these connected / merging ....... DSU
   +-- regions, reachability ............... GRAPH
   +-- critical edges, mutual reach ........ SCC
   +-- use every edge once ................. EULER
   +-- pair up two sides under limits ...... FLOW (n <= 20: BITDP)
   +-- visit all nodes, n <= 20 ............ BITDP

4. String
   +-- brackets or nesting ................. STACK
   +-- palindrome .......................... PALIN (just checking one: TWOPTR)
   +-- two strings aligned/transformed ..... STRDP
   +-- find a pattern in a text ............ KMP (many patterns: SUFFIX or TRIE)
   +-- prefixes or a dictionary ............ TRIE
   +-- compare many substrings ............. RHASH or SUFFIX
   +-- best substring with a constraint .... WINDOW
   +-- anagram, frequencies ................ HASH, COUNT
   +-- follow formatting rules ............. STRING

5. Array / sequence
   +-- "list all" and n <= 20 .............. BACKTRACK
   +-- n <= 20, assign or select ........... BITDP
   +-- n about 40, subsets ................. MITM
   +-- contiguous subarray
   |     +-- fixed or monotone condition ... WINDOW
   |     +-- max/min of each window ........ MONOQ
   |     +-- sum equals k (negatives) ...... PREFIX
   |     +-- maximum sum or product ........ KADANE
   |     +-- depends on each min or max .... MONO
   +-- next greater / smaller .............. MONO
   +-- updates mixed with range queries .... RANGE
   +-- only range queries, or only updates . PREFIX
   +-- values are 1..n, find missing/dup ... CYCLIC
   +-- best value of a unimodal function ... TERNARY
   +-- limits tiny enough to try all ....... BRUTE
   +-- sorted, or order does not matter
   |     +-- find a position or value ...... BSEARCH
   |     +-- pairs or triplets ............. TWOPTR (unsorted pair sum: HASH)
   |     +-- overlapping ranges ............ INTERVALS
   |     +-- neighbours decide the answer .. SORT
   +-- k-th or top k ....................... QSEL, HEAP
   +-- repeatedly take the best ............ HEAP
   +-- "minimize the maximum" .............. BSANS
   +-- count pairs i<j with an order ....... DNC or RANGE
   +-- count ways / best total ............. go to 6
   +-- "return any valid answer" ........... CONSTRUCT
   +-- bits, XOR, AND, OR .................. BITS (maximum XOR pair: TRIE)
   +-- the statement is the algorithm ...... SIM

6. Optimise or count over choices
   +-- a local choice is provably safe ..... GREEDY
   +-- otherwise it is DP; what is the state?
         +-- position ...................... DP1D
         +-- position + capacity/sum ....... KNAP
         +-- position + mode ............... STATEDP
         +-- two positions, two sequences .. STRDP
         +-- a segment [l, r] .............. INTERVAL
         +-- last chosen element ........... LIS
         +-- set of used items ............. BITDP
         +-- digits of a number ............ DIGIT
         +-- correct but too slow .......... DPOPT

7. Numbers
   +-- primes, divisors, gcd, mod .......... NUMTH
   +-- how many ways, huge answer .......... COMB
   +-- count numbers in a range ............ DIGIT
   +-- expectation or randomness ........... PROB
   +-- linear recurrence, n up to 1e18 ..... MATRIXPOW
   +-- otherwise, try small cases .......... MATH
```

## Constraint sizes hint at complexity

| n up to | Affordable | Think of |
|---|---|---|
| 10 | n! | permutations |
| 20 | 2^n * n | subsets, bitmask DP |
| 40 | 2^(n/2) | meet in the middle |
| 500 | n^3 | interval DP, Floyd-Warshall |
| 5,000 | n^2 | two-sequence DP |
| 100,000 to 1,000,000 | n log n | sort, heap, binary search, segment tree |
| 1e9 and above | log n or sqrt n | math, binary search, matrix power |

## Rebuild

`python build.py <data-dir>`, where the directory holds:

| File | Source |
|---|---|
| lc.json | the list of `data.questions` from all pages of `questionList` at https://leetcode.com/graphql (questionFrontendId, title, titleSlug, difficulty, isPaidOnly, topicTags{slug}) |
| cf.raw | https://codeforces.com/api/problemset.problems |
| ac.raw | https://kenkoooo.com/atcoder/resources/problems.json |
| acm.raw | https://kenkoooo.com/atcoder/resources/problem-models.json |
| cses.json | list of [id, name, section] parsed from https://cses.fi/problemset/list/ |

Fix a wrong assignment in overrides.py, then rebuild.
