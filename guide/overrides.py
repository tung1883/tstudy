"""Hand corrections. LC: problem number -> pattern. IDEAS: per-problem key idea."""
from patterns import P

# every example listed in the catalogue belongs to its pattern
LC = {}
for code, v in P.items():
    for n in v['ex']:
        LC.setdefault(n, code)

FIX = """
TWOPTR 11 42 167
GREEDY 45 55 376 678
DPGRID 62
BACKTRACK 79
DP1D 91 139
HASH 49 128 217
GRAPH 130 200 399 695
BST 235
COUNT 169 242 347
QSEL 215 973
CYCLIC 268 448
FASTSLOW 287
KNAP 279
TREE 297 543 572
HEAP 23 218 1046
DNC 912
INTERVALS 57 452 1851
BSANS 774 875 1011 1283 1482 1760 1870 1898 2064 2187 2226 2560 2616
INTERVAL 87 312 375 546 664 1000 1039 1130 1547
STATEDP 121 714
"""
for line in FIX.split('\n'):
    if line:
        code, *nums = line.split()
        LC.update({int(n): code for n in nums})

# Problems without official tags, solved from their statements: number|pattern (- = none)|key idea
NEW = """
2753|INTERACT|walk to an open door, then take k more steps closing open ones; the last step that found an open door is the answer (from title, premium)
3253|DP1D|dp over target prefixes, try each word that matches at i (trie speeds it up) (from title, premium)
3778|DIJKSTRA|state (node, skipped one edge?); allow one free edge, the minimum picks the largest (from title, premium)
3907|RANGE|scan from the right with one Fenwick tree per parity (from title, premium)
3963|CONSTRUCT|open only the first row and the last column
4070|SIM|add min(d, 10-d) for each consecutive pair of digits
4071|GREEDY|reversing a suffix changes only the edge into position k; try every k in O(1)
4072|KADANE|Kadane with state (sign of next element, deletion used)
4073|MATRIXPOW|all runs must have odd length, so the answer is 2*Fibonacci(n); use fast doubling
4074|BRUTE|n is 100: try all ordered pairs
4075|MATH|all elements must share residue r mod k, and (len-1)*r = 0 mod k; scan equal-residue blocks
4076|MATH|same as I in O(n): in each equal-residue block the best len is 1 + floor((L-1)/p)*p with p = k/gcd(r,k)
4077|BITDP|trie; each node's child order is independent: count pairwise cross inversions, subset DP over at most 10 children
4078|BRUTE|check every three consecutive Fibonacci numbers up to n
4079|GREEDY|to maximise the count take the smallest primes while the sum stays <= s
4080|DESIGN|hash set of booked seats; a window seat costs 3 if its middle neighbour is booked
4081|KNAP|0/1 knapsack keeping fewest primes per sum; DP from the largest prime down, then rebuild smallest first
4083|GREEDY|keep one element per run of equal values: answer n - number of runs
4084|SIM|follow the arrows with a visited set
4085|TREE|colours force each edge's direction (R to B to W); need exactly one in-degree 0 node, with degree <= 2
4086|INTERVALS|merge targets, then greedy cover: at the first uncovered point take the available interval reaching farthest
4087|HEAP|slide the window; swap its smallest values with the largest outside while it gains, tracked by ordered sets (from title, premium)
4088|SIM|one pass, add peaks and subtract valleys
4089|COUNT|each maximal run of in-range values of length L gives L(L+1)/2
4090|PREFIX|for each split, count starts and ends by distinct count c and add L[c]*R[c]
4091|PREFIX|same, maintaining L and R by the gaps between last (next) occurrences of the 26 letters
4092|SIM|popcount both numbers, apply the rule
4093|GREEDY|gain of x = digits sorted descending minus x; add the k largest positive gains
4094|BRUTE|for each start extend the end, keeping how many distinct values have count != their rank
4095|RHASH|length is k(k+1)/2 so k is about 315 at most; sweep starts right to left with a move-to-front list and verify by random hashing
4097|BRUTE|concatenate each pair and take the minimum
4111|BRUTE|n is 100: keep running AND and minimum for each start
4112|TREEDP|post-order: dp = score + sum(children) minus the minimum child (op 1), or minus min(0, that) (op 0)
4113|GAME|dp[i] = best score difference for the mover; take 1 or 2, keep the sign if the turn stays, else negate
4114|BITS|a minimum x is valid where all neighbours contain its bits; extend to the nearest missing bit, count once per x
4116|SIM|simulate with two counters
4117|MATH|answer min(max-min, middle value)
4118|DP1D|dp[i][h] strictly increasing from the left and from the right, join at each peak
4119|BITDP|window ANDs forbid submasks of the complement; SOS DP, then take the smallest popcount (no answer if some AND is 0)
4120|SIM|compare 2*a[i] with the neighbour sum
4121|GREEDY|cost is value * (elements outside its run); take the best run that touches an interior index
4122|DIJKSTRA|push every arrival time; a node activates when its required number of arrivals has popped
4123|GREEDY|use both ends, then add the smallest interior values in pairs while the pair sum is negative
4124|HEAP|slope trick: isotonic L1 cost from both sides with max-heaps (from title, premium)
4125|HASH|put values in a set and test each reversed value
4126|COMB|k independent chains: 26^k * 25^(n-k)
4127|DP1D|normal-only DP from left and right; try each city as the digital one, using binary search for the 2*gap limit
4128|RANGE|two Fenwick trees: answer = sum(i*a) - (l-1)*sum(a)
4130|SIM|simulate the two queues bag by bag
4131|STRING|split on spaces and shift each letter back mod 26
4132|CONSTRUCT|sort; when a prefix would equal k swap in a larger value; impossible if the total is k or none exists
4133|KNAP|for each split keep reachable (count, sum) bitsets on both sides and match equal count and sum
4134|SIM|apply the rule k times on a copy
4135|GRAPH|multi-source BFS from boundary cells that open outward
4136|DSU|union each mismatched mirror pair: answer = values involved - components
4137|DIJKSTRA|Dijkstra over the 8! permutations
4139|DP1D|dp over indices where i-j is prime
4140|HASH|map digit sum to count, adding index j-d as j advances
4141|DP1D|O(n^2) dp where abs(a[i]-a[j]) is prime; sieve to 1e7
4142|BRUTE|only 351 letter ranges: distinct counts change at first/last occurrences, so walk those 52 breakpoints per range
"""
IDEAS = {}
for line in NEW.strip().split('\n'):
    n, code, idea = line.split('|')
    IDEAS[int(n)] = idea
    if code != '-':
        LC[int(n)] = code

# untagged database problems
for n in [2793, 2820, *range(2877, 2892), 3617, 3626, 3642, 3657, 3673, 3705, 3716, 3764, 3793, 3808, 3832]:
    LC[n] = 'SQL'

# CSES sections that mix techniques: task|pattern|key idea (from the title and standard solution)
CSES_RAW = """
1628|MITM|subset sums of both halves, count matches with sort
2136|BITS|store rows as integers and popcount the XOR of every pair
3360|BITS|for each row pair AND the bitsets; two common columns form a rectangle
2137|BITS|popcount of row AND = k, add k(k-1)/2
2138|TOPO|condense the DAG order and OR reachability bitsets
2143|SCC|condense SCCs, then OR bitsets in reverse topological order
2072|RANGE|implicit treap: split and concatenate
2073|RANGE|implicit treap with a lazy reverse flag
2076|SCC|bridges with low-link
2077|SCC|articulation points with low-link
2078|COMB|answer is 2^(m-n+components)
2086|DPOPT|partition DP with convex hull trick or divide and conquer optimisation
2087|DPOPT|weighted 1D k-median DP with divide and conquer optimisation
2088|DPOPT|interval DP with Knuth optimisation
2111|MATRIXPOW|FFT: convolve the two frequency arrays
2112|MATRIXPOW|FFT of prefix-count frequencies with their reverse
2113|MATRIXPOW|FFT convolution with one array reversed
2101|DSU|union by rank without path compression (or parallel binary search); query max edge time on the path
2133|DSU|offline: segment tree over time with a rollback DSU
2121|FLOW|min cost flow with k units
2129|FLOW|Hungarian algorithm or min cost flow
2130|FLOW|min cost flow with unit capacities, then decompose k paths
1087|GREEDY|each time all 4 letters have appeared, output the last one completed
3150|COMB|each element counts in (i - previous occurrence) * (n - i) subarrays
3190|DP1D|dp over cuts with a window start where all values stay distinct, using prefix sums
3175|CONSTRUCT|search small n by brute force and append a repeating block of 5
2422|BSANS|binary search x and count entries <= x row by row
3151|SORT|rounds = max over elements of original index minus sorted index
3152|SIM|after k rounds each a[i] is the minimum of a window heap of size k+1
3306|GEOM|rotate to (x+y, x-y) or run multi-source BFS for nearest Manhattan distance
3307|DNC|nearest to the left in x with a prefix max over y, repeated for four directions
1142|MONO|largest rectangle in a histogram
2186|HASH|prefix map of letter-count differences relative to the first letter
3193|BITS|XOR basis over prime parity vectors: 2^(n-rank) subsets
3213|MATH|possible iff x is a multiple of gcd(a,b) and fits; simulate pouring
3214|MATH|as above, choose the cheaper pouring direction and count water moved
2425|MATH|compare sorted prefix sums in both directions to decide the heavier side
3301|STACK|merge stack of blocks while the average does not decrease
3302|KNAP|subtract the target from every value and count subsets with sum zero
3361|TWOPTR|same trick as above, search prefixes in both arrays for equal difference
1747|GREEDY|move largest values outward; count larger elements on each side with a BIT, add the smaller
3404|LIS|map values to positions, then longest increasing subsequence with duplicates in reverse order
1188|BST|keep a multiset of run boundaries and lengths
1086|DIGIT|binary search n using the digit-count of 1 up to n
1147|MONO|largest rectangle of empty cells using column heights
1162|DNC|count inversions, LIS, and permutation cycles for the different move types
1191|LCA|two pointers for the next segment start, then binary lifting around the circle
2414|SORT|smallest sum fixes the second element; remove generated sums from a multiset, try each pairing
3215|MATH|unfold reflections with period 2(n-1)
3216|MATH|period per axis, combine with lcm and count repeated cells on the diagonal paths
3218|MATH|closed formula for small and far cells, BFS a small board for exceptions
3108|HEAP|extend sorted subset sums best-first with a heap
3109|HEAP|same best-first expansion on subsets of fixed size
2132|MONO|offline queries with a monotonic stack and a Fenwick tree
1189|PREFIX|cost is the sum of abs(prefix differences minus their median)
1698|CONSTRUCT|each permutation cycle splits into two reversals, so at most 2 rounds
2430|CONSTRUCT|apply the Euclidean algorithm to the counts of 0 and 1, pick a coprime split
1706|KNAP|DSU gives component sizes, then bitset subset sum
3312|SCC|each cell has two allowed letters: 2-SAT
2426|GREEDY|sort by x-y and keep the best a and b on each side with two heaps
2174|DIGIT|memoised DP on (suffix value, largest digit of prefix) returning steps and remainder
3159|HEAP|sort descending and keep differences; search for a way to reach zero (greedy with sign choice)
2432|FLOW|bipartite rows to columns max flow with demanded degrees
2131|FLOW|min cost max flow over rows and columns
2115|MATRIXPOW|FFT on frequencies of prefix ones-counts
2075|RANGE|implicit treap; move value i to position i with one reversal each
1159|KNAP|split each count into powers of two, then 0/1 knapsack
3402|GREEDY|sorted array: choose k adjacent pairs with DP or the exchange-heap trick
3425|BRUTE|pigeonhole: random subsets collide quickly, store sum to mask
1157|RANGE|keep a set of used values per row and column with bitsets for the mex
1148|MONO|count maximal empty rectangles with a histogram stack, then propagate to smaller sizes
1161|HEAP|Huffman merging of the two smallest
3401|TERNARY|total cost is convex in the target length: move to the median
1665|KNAP|sort skills, DP over open teams and accumulated difference
2402|SCC|conflicts between elements form a graph that must be bipartite; check by 2-colouring with a DSU
"""
CSES = {}
for line in CSES_RAW.strip().split('\n'):
    i, code, idea = line.split('|')
    CSES[i] = (code, idea)
