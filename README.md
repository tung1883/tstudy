# tstudy

Study notes and exercises from tung1883: algorithms, low-level systems and everything I find interesting!

## My guide

I wanted one place for the stuff I'm learning, so here it is: [guide/guide.html](guide/guide.html).

I split it into eight tracks:

| Track | What's inside |
|---|---|
| Algorithms | Patterns to help solve LeetCode, Codeforces and other sites |
| System Design | backend and system design |
| CTF | web, binaries, reversing, crypto and forensics |
| DevOps | shipping, containers and infrastructure |
| Network | how packets get around |
| Linux | the shell, processes, permissions, files and services |
| Low level | hardware, assembly, C, operating systems and compilers |
| Database | modelling, SQL, indexes, transactions and recovery |

Ideas are easier to get when you can watch them move, so there are lots of animations. Here are a few:

| | |
|---|---|
| ![Breadth-first search](guide/previews/breadth-first-search.svg) | ![Merge sort](guide/previews/merge-sort.svg) |
| ![Monotonic stack](guide/previews/monotonic-stack.svg) | ![B+tree inserts and splits](guide/previews/b-tree-split.svg) |
| ![Load balancing](guide/previews/load-balancer.svg) | ![TCP handshake and retransmit](guide/previews/tcp-handshake.svg) |

## What else is here

| Folder | What I keep there |
|---|---|
| [guide/](guide/) | the guide and the scripts that build it |
| [leetcode/](leetcode/) | my C solutions, with tests and benchmarks |
| [alg/](alg/) | algorithms |
| [hardware-benchmarks/](hardware-benchmarks/) | experiments with caches, branch prediction and SIMD |

## Building the guide yourself

```sh
python guide/build-guide.py     # makes guide/guide.html
python guide/templates.py       # checks the code samples
```
