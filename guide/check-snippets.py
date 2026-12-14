"""Compile or run the code shown on the cards, where this machine can.
C is compiled with gcc, NASM with nasm, Python and JavaScript are run or parsed."""
import json, pathlib, shutil, sqlite3, subprocess, sys, tempfile
root = pathlib.Path(__file__).parent

DUMP = """
const fs=require('fs'),vm=require('vm'); const ctx={}; vm.createContext(ctx);
let src=''; ctx.V={}; for (const f of ['tracks','advanced','design','ctf','devops','net','linux','low','db','depth']) src+=fs.readFileSync('web/'+f+'.js','utf8')+'\\n';
vm.runInContext(src+'; globalThis.out=JSON.stringify(Object.entries(DEPTH).filter(([c,d])=>d.src).map(([c,d])=>[c,d.lang,d.src]))',ctx);
process.stdout.write(ctx.out);
"""
# snippets that need things this machine does not have (a server, a database, a live peer)
CONTEXT_ONLY = {'S_LB', 'S_REALTIME'}

# the database cards' SQL runs against this little schema
SCHEMA = '''
CREATE TABLE customers(id integer PRIMARY KEY, name text, city text);
CREATE TABLE orders(id integer PRIMARY KEY, customer_id integer, total integer, created_at text);
CREATE TABLE accounts(id integer PRIMARY KEY, balance integer, version integer);
INSERT INTO customers VALUES (1,'An','Hanoi'),(2,'Bo','Hue'),(3,'Cy','Hanoi');
INSERT INTO orders VALUES (1,1,60,'2026-01-01'),(2,1,70,'2026-01-02'),(3,2,30,'2026-01-03');
INSERT INTO accounts VALUES (1,100,1),(2,50,1);
'''

def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=30, **kw)

def main():
    snippets = json.loads(run(['node', '-e', DUMP], cwd=root).stdout)
    done, skipped, bad = [], [], []
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d)
        for code, lang, src in snippets:
            if lang == 'python':
                f = d / 'x.py'; f.write_text(src, encoding='utf8')
                # self-contained snippets are executed; ones using db, cur or cache are only parsed
                needs_context = any(w in src for w in ('cur.', 'db.', 'cache', 'mailer'))
                r = run([sys.executable, '-c', 'import ast,sys;ast.parse(open(sys.argv[1]).read())', str(f)]) if needs_context else run([sys.executable, str(f)], cwd=d)
                how = 'parsed' if needs_context else 'ran'
            elif lang == 'sql' and code.startswith('D_'):
                db = sqlite3.connect(':memory:')
                try:
                    db.executescript(SCHEMA + src)
                    done.append((code, 'ran', ''))
                except sqlite3.Error as e:
                    bad.append((code, 'ran', str(e)))
                continue
            elif lang == 'c':
                f = d / 'x.c'; f.write_text(src, encoding='utf8')
                r, how = run(['gcc', '-c', '-Wall', str(f), '-o', str(d / 'x.o')]), 'compiled'
            elif lang == 'asm':
                f = d / 'x.asm'; f.write_text(src, encoding='utf8')
                r, how = run(['nasm', '-f', 'elf64', str(f), '-o', str(d / 'x.o')]), 'assembled'
            elif lang == 'javascript' and code not in CONTEXT_ONLY:
                f = d / 'x.js'; f.write_text(src, encoding='utf8')
                r, how = run(['node', '--check', str(f)]), 'parsed'
            else:
                skipped.append((code, lang)); continue
            (done if r.returncode == 0 else bad).append((code, how, r.stderr.strip()[:300]))
    for how in ('ran', 'compiled', 'assembled', 'parsed'):
        print(how, len([x for x in done if x[1] == how]))
    print('not checkable here:', len(skipped), sorted({l for _, l in skipped}))
    for b in bad:
        print('FAIL', b[0], b[2])
    return bool(bad)

if __name__ == '__main__':
    sys.exit(main())
