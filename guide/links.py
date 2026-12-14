"""Check every reading link and write web/links.js with the ones that load.
Codeforces entries take their title from the Codeforces API, so a wrong id cannot slip through."""
import concurrent.futures, html, json, os, pathlib, re, subprocess, time, urllib.request
root = pathlib.Path(__file__).parent

CF = {  # blog entry id: pattern codes
    18051: 'RANGE', 15890: 'RANGE', 57319: 'A_BEATS', 45223: 'A_SOS BITDP', 48417: '', 43499: 'A_FFT MATRIXPOW',
    44351: 'A_DSUTREE', 11080: 'BST', 53170: 'A_HLD', 62393: 'HASH', 60442: 'RHASH', 4898: 'RHASH', 47821: 'A_SLOPE',
    77298: 'A_SLOPE', 8219: 'DPOPT', 63823: 'A_LICHAO DPOPT', 75885: 'A_LCT', 80383: 'A_LCT', 81516: 'BITDP',
    22616: 'RANGE', 67138: 'LCA', 68138: 'A_BRIDGE SCC', 53925: 'A_MOBIUS', 54090: 'NUMTH', 61306: 'A_BM',
    100158: 'A_BM MATRIXPOW', 72527: 'NUMTH', 68953: 'A_XORBASIS BITS', 64625: 'COMB', 78564: 'RANGE TREE',
    43230: 'RANGE', 61203: 'RANGE', 73707: 'A_CENTROID', 16221: 'GRAPH', 57282: '', 91363: '', 63026: '', 98806: '',
    70018: 'DP1D', 79048: 'TREE',
}
OTHER = {
    'https://cp-algorithms.com/string/prefix-function.html': ('Prefix function (cp-algorithms)', 'KMP'),
    'https://cp-algorithms.com/string/string-hashing.html': ('String hashing (cp-algorithms)', 'RHASH'),
    'https://cp-algorithms.com/string/aho_corasick.html': ('Aho-Corasick (cp-algorithms)', 'SUFFIX TRIE'),
    'https://cp-algorithms.com/string/suffix-array.html': ('Suffix array (cp-algorithms)', 'SUFFIX'),
    'https://cp-algorithms.com/string/manacher.html': ('Manacher (cp-algorithms)', 'PALIN'),
    'https://cp-algorithms.com/num_methods/binary_search.html': ('Binary search (cp-algorithms)', 'BSEARCH BSANS'),
    'https://cp-algorithms.com/num_methods/ternary_search.html': ('Ternary search (cp-algorithms)', 'TERNARY'),
    'https://cp-algorithms.com/data_structures/stack_queue_modification.html': ('Min stack and min queue (cp-algorithms)', 'MONO MONOQ STACK'),
    'https://cp-algorithms.com/data_structures/disjoint_set_union.html': ('Disjoint set union (cp-algorithms)', 'DSU A_OFFDSU'),
    'https://cp-algorithms.com/data_structures/segment_tree.html': ('Segment tree (cp-algorithms)', 'RANGE A_PSEG'),
    'https://cp-algorithms.com/graph/dijkstra.html': ('Dijkstra (cp-algorithms)', 'DIJKSTRA'),
    'https://cp-algorithms.com/graph/mst_kruskal.html': ('Kruskal (cp-algorithms)', 'MST'),
    'https://cp-algorithms.com/graph/strongly-connected-components.html': ('Strongly connected components (cp-algorithms)', 'SCC'),
    'https://cp-algorithms.com/graph/bridge-searching.html': ('Finding bridges (cp-algorithms)', 'A_BRIDGE'),
    'https://cp-algorithms.com/graph/euler_path.html': ('Euler path (cp-algorithms)', 'EULER'),
    'https://cp-algorithms.com/graph/dinic.html': ('Dinic max flow (cp-algorithms)', 'FLOW'),
    'https://cp-algorithms.com/graph/topological-sort.html': ('Topological sort (cp-algorithms)', 'TOPO'),
    'https://cp-algorithms.com/graph/hld.html': ('Heavy-light decomposition (cp-algorithms)', 'A_HLD'),
    'https://cp-algorithms.com/graph/lca_binary_lifting.html': ('LCA by binary lifting (cp-algorithms)', 'LCA'),
    'https://cp-algorithms.com/dynamic_programming/knapsack.html': ('Knapsack (cp-algorithms)', 'KNAP'),
    'https://cp-algorithms.com/sequences/longest_increasing_subsequence.html': ('Longest increasing subsequence (cp-algorithms)', 'LIS'),
    'https://cp-algorithms.com/geometry/convex-hull.html': ('Convex hull (cp-algorithms)', 'GEOM'),
    'https://cp-algorithms.com/game_theory/sprague-grundy-nim.html': ('Sprague-Grundy (cp-algorithms)', 'GAME'),
    'https://beej.us/guide/bgnet/': ("Beej's guide to network programming", 'N_TCP N_MODEL'),
    'https://www.rfc-editor.org/rfc/rfc9293': ('RFC 9293: TCP', 'N_TCP'),
    'https://howdns.works/': ('How DNS works, illustrated', 'N_DNS'),
    'https://developer.mozilla.org/en-US/docs/Web/HTTP': ('MDN: HTTP', 'N_HTTP'),
    'https://tls13.xargs.org/': ('The illustrated TLS 1.3 connection', 'N_TLS'),
    'https://wiki.nftables.org/': ('nftables wiki', 'N_NAT'),
    'https://www.practicalnetworking.net/': ('Practical Networking', 'N_ARP N_SUBNET N_ROUTE'),
    'https://tldp.org/LDP/abs/html/': ('Advanced Bash-Scripting Guide', 'L_PIPE L_TEXT'),
    'https://www.grymoire.com/Unix/Awk.html': ('Awk tutorial', 'L_TEXT'),
    'https://man7.org/linux/man-pages/man7/signal.7.html': ('man 7 signal', 'L_PROC'),
    'https://man7.org/linux/man-pages/man7/path_resolution.7.html': ('man 7 path_resolution', 'L_PERM L_FS'),
    'https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html': ('systemd service units', 'L_SYSTEMD L_LOG'),
    'https://man.openbsd.org/ssh_config': ('ssh_config manual', 'L_SSH'),
    'https://www.postgresql.org/docs/current/backup.html': ('PostgreSQL backup and restore', 'L_DB O_BACKUP'),
    'https://pages.cs.wisc.edu/~remzi/OSTEP/': ('Operating Systems: Three Easy Pieces (free)', 'K_SYSCALL K_VM K_SCHED K_SYNC K_IO'),
    'https://www.nand2tetris.org/': ('Nand2Tetris', 'H_LOGIC H_BITS'),
    'https://godbolt.org/': ('Compiler Explorer', 'A_REGS P_OPT H_PIPE'),
    'https://cs.lmu.edu/~ray/notes/nasmtutorial/': ('NASM tutorial', 'A_REGS A_CALL'),
    'https://lwn.net/Articles/250967/': ('What every programmer should know about memory', 'H_CACHE'),
    'https://refspecs.linuxfoundation.org/': ('ELF and ABI specifications', 'A_LINK A_CALL'),
    'https://beej.us/guide/bgc/': ("Beej's guide to C", 'C_MEM'),
    'https://craftinginterpreters.com/': ('Crafting Interpreters (free online)', 'P_LEX P_TYPE P_GEN'),
    'https://sqlbolt.com/': ('SQLBolt: interactive SQL', 'D_JOIN D_AGG D_MODEL'),
    'https://pgexercises.com/': ('PostgreSQL exercises', 'D_JOIN D_AGG'),
    'https://15445.courses.cs.cmu.edu/': ('CMU 15-445: database systems', 'D_STORE D_BTREE D_ALGO D_WAL D_MVCC'),
    'https://www.postgresql.org/docs/current/using-explain.html': ('PostgreSQL: using EXPLAIN', 'D_PLAN'),
    'https://www.postgresql.org/docs/current/mvcc-intro.html': ('PostgreSQL: MVCC', 'D_MVCC D_ACID D_LOCK'),
    'https://www.postgresql.org/docs/current/wal-intro.html': ('PostgreSQL: write-ahead logging', 'D_WAL'),
    'https://www.postgresql.org/docs/current/ddl-constraints.html': ('PostgreSQL: constraints', 'D_MODEL D_NORMAL'),
    'https://redis.io/docs/latest/develop/data-types/': ('Redis data types', 'D_REDIS D_NOSQL'),
    'https://github.com/facebook/rocksdb/wiki/RocksDB-Overview': ('RocksDB overview', 'D_LSM'),
    'https://martinfowler.com/articles/evodb.html': ('Evolutionary database design', 'D_MIGRATE'),
    'https://usaco.guide/': ('USACO Guide: structured topic path', ''),
    'https://cses.fi/book/book.pdf': ("Competitive Programmer's Handbook (free book)", ''),
    'https://github.com/techschool/simplebank': ('simplebank: a backend built lecture by lecture', 'S_API S_TXN S_AUTH S_QUEUE'),
    'https://github.com/donnemartin/system-design-primer': ('System design primer', 'S_METHOD S_URL S_FEED S_CACHE S_SHARD S_REPL'),
    'https://microservices.io/patterns/data/transactional-outbox.html': ('Transactional outbox', 'S_OUTBOX'),
    'https://www.postgresql.org/docs/current/transaction-iso.html': ('PostgreSQL transaction isolation', 'S_TXN'),
    'https://www.postgresql.org/docs/current/explicit-locking.html': ('PostgreSQL explicit locking', 'S_DEADLOCK'),
    'https://use-the-index-luke.com/': ('Use The Index, Luke', 'S_INDEX'),
    'https://grpc.io/docs/what-is-grpc/introduction/': ('Introduction to gRPC', 'S_API'),
    'https://portswigger.net/web-security/sql-injection': ('Web Security Academy: SQL injection', 'C_SQLI'),
    'https://portswigger.net/web-security/cross-site-scripting': ('Web Security Academy: XSS', 'C_XSS'),
    'https://portswigger.net/web-security/ssrf': ('Web Security Academy: SSRF', 'C_SSRF'),
    'https://portswigger.net/web-security/file-path-traversal': ('Web Security Academy: path traversal', 'C_PATH'),
    'https://portswigger.net/web-security/access-control': ('Web Security Academy: access control', 'C_ACCESS'),
    'https://pwn.college/': ('pwn.college: guided binary exploitation', 'C_BOF C_ROP C_FMT C_PRIVESC'),
    'https://ropemporium.com/': ('ROP Emporium', 'C_ROP'),
    'https://exploit.education/phoenix/': ('Phoenix: offline practice VM', 'C_BOF C_FMT'),
    'https://crackmes.one/': ('crackmes.one: reversing practice', 'C_REV'),
    'https://cryptohack.org/': ('CryptoHack', 'C_RSA C_XOR C_HASH'),
    'https://cryptopals.com/': ('Cryptopals challenges', 'C_XOR C_HASH'),
    'https://picoctf.org/': ('picoCTF', 'C_RECON C_FORENSIC C_PCAP'),
    'https://ctftime.org/writeups': ('CTFtime writeups', 'C_RECON'),
    'https://wiki.wireshark.org/SampleCaptures': ('Wireshark sample captures', 'C_PCAP'),
    'https://overthewire.org/wargames/bandit/': ('OverTheWire Bandit', 'C_PRIVESC'),
    'https://trunkbaseddevelopment.com/': ('Trunk based development', 'O_GIT'),
    'https://docs.github.com/en/actions': ('GitHub Actions documentation', 'O_CICD'),
    'https://martinfowler.com/bliki/CanaryRelease.html': ('Canary release', 'O_DEPLOY'),
    'https://docs.docker.com/build/building/multi-stage/': ('Multi-stage builds', 'O_IMAGE'),
    'https://kubernetes.io/docs/concepts/overview/': ('Kubernetes concepts', 'O_K8S'),
    'https://kubernetes.io/docs/tasks/debug/debug-application/': ('Debugging applications on Kubernetes', 'O_K8SDEBUG'),
    'https://opentofu.org/docs/': ('OpenTofu documentation', 'O_IAC'),
    'https://docs.ansible.com/ansible/latest/getting_started/index.html': ('Getting started with Ansible', 'O_CONFIG'),
    'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html': ('OWASP secrets management', 'O_SECRETS'),
    'https://sre.google/sre-book/monitoring-distributed-systems/': ('SRE book: monitoring', 'O_OBS'),
    'https://sre.google/sre-book/service-level-objectives/': ('SRE book: service level objectives', 'O_SLO'),
    'https://sre.google/sre-book/managing-incidents/': ('SRE book: managing incidents', 'O_INCIDENT'),
    'https://www.brendangregg.com/usemethod.html': ('The USE method', 'O_LATENCY'),
    'https://www.cloudflare.com/learning/': ('Cloudflare learning center', 'O_NET S_CDN S_RATE S_LB'),
}

UA = {'User-Agent': 'Mozilla/5.0 (link check)'}

def alive(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
            return r.status == 200
    except urllib.error.HTTPError as e:
        print('  ', e.code, url)
    except Exception:
        # Python's certificate store misses some sites that curl accepts
        code = subprocess.run(['curl', '-sSL', '-o', os.devnull, '-w', '%{http_code}', '-m', '30', url],
                              capture_output=True, text=True).stdout
        if code == '200':
            return True
        print('  ', code, url)
    return False

def cf_title(i):
    for _ in range(4):
        try:
            r = json.load(urllib.request.urlopen('https://codeforces.com/api/blogEntry.view?blogEntryId=%d' % i, timeout=30))
            time.sleep(2.1)
            return html.unescape(re.sub('<[^>]+>', '', r['result']['title'])).strip()
        except urllib.error.HTTPError as e:
            if e.code == 400:
                return None
        except Exception:
            pass
        time.sleep(4)

if __name__ == '__main__':
    links = []
    for i, codes in CF.items():
        t = cf_title(i)
        if t:
            links.append(dict(t=t, u='https://codeforces.com/blog/entry/%d' % i, c=codes.split(), cf=True))
        else:
            print('  no blog', i)
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        for url, ok in zip(OTHER, ex.map(alive, OTHER)):
            if ok:
                links.append(dict(t=OTHER[url][0], u=url, c=OTHER[url][1].split()))
    text = json.dumps(links, ensure_ascii=False, indent=0).replace('</', '<\\/')
    (root / 'web/links.js').write_text('/* generated by links.py */\nconst LINKS = %s;\n' % text, encoding='utf8', newline='\n')
    print('kept', len(links), 'of', len(CF) + len(OTHER))
