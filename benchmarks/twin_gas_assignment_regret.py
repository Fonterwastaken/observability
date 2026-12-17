#!/usr/bin/env python3
"""EXPLORATORY board-held-out assignment-regret benchmark for UCI Twin Gas Sensor Arrays (Fonollosa, 2016).
Input: official ZIP or extracted directory. No raw data redistribution.
The dataset's page contains a research-only notice as well as a CC BY 4.0
statement; this benchmark is restricted to research pending clarification.
No learned physical semantics or hardware control is evaluated.
"""
import argparse, csv, hashlib, io, itertools, json, math, pathlib, re, statistics, zipfile

PAT = re.compile(r"B([1-5])_G(Ea|CO|Ey|Me)_F(\d+)_R(\d+)\.txt$", re.I)

def recordings(path):
    if path.is_dir():
        for p in sorted(path.rglob("*.txt")):
            m = PAT.search(p.name)
            if m:
                with p.open("rb") as f: yield m.groups(), f
    else:
        with zipfile.ZipFile(path) as z:
            for name in sorted(z.namelist()):
                m = PAT.search(name)
                if m:
                    with z.open(name) as f: yield m.groups(), f

def feature(f):
    # Post-hoc correction motivated by the published 50-150 s exposure protocol.
    # Resistance log-ratio of 110-150 s exposure vs 10-45 s baseline.
    early = [[] for _ in range(8)]
    late = [[] for _ in range(8)]
    for j,line in enumerate(f):
        if j % 100: continue
        try: v = [float(x) for x in line.split()]
        except ValueError: continue
        if len(v)!=9 or not all(math.isfinite(x) for x in v):
            continue
        t = v[0]
        dest = early if 10<=t<45 else late if 110<=t<150 else None
        if dest is not None:
            for i,x in enumerate(v[1:]):
                if x>0: dest[i].append(x)
    if any(len(x)<5 for x in early+late): return None
    return [math.log(statistics.median(l)/statistics.median(e)) for e,l in zip(early,late)]

def analyze(path):
    data={}; valid=skipped=0
    for (board,gas,con,rep),f in recordings(path):
        v=feature(f)
        if v is None: skipped+=1; continue
        data.setdefault((int(board),gas.upper(),int(con)),[]).append(v)
        valid+=1
    med={k:[statistics.median(v[i] for v in rows) for i in range(8)] for k,rows in data.items()}
    boards=sorted({b for b,g,c in med})
    conditions=sorted(set.intersection(*[{(g,c) for d,g,c in med if d==b} for b in boards]))
    assert len(boards)==5 and len(conditions)==40
    X={b:[[med[b,g,c][i] for g,c in conditions] for i in range(8)] for b in boards}
    perms=list(itertools.permutations(range(8)))
    ident=tuple(range(8))
    tasks={"pin":list(range(8)),"model":[i%4 for i in range(8)],"heater":[i//4 for i in range(8)]}
    folds=[]
    def dist(x,y):
        return math.sqrt(sum((a-b)**2 for a,b in zip(x,y))/len(x))
    for held in boards:
        other=[b for b in boards if b!=held]
        for train in itertools.combinations(other,2):
            cal=[b for b in other if b not in train]
            proto=[[statistics.mean(X[b][i][j] for b in train) for j in range(len(conditions))] for i in range(8)]
            # Whole-board assignment regret; train/calibration/test roles are separate.
            def costs(b):
                D=[[dist(X[b][i],proto[j]) for j in range(8)] for i in range(8)]
                values=[sum(D[i][j] for i,j in enumerate(p)) for p in perms]
                best=min(values)
                return values,best,max(0.0,values[0]-best)
            tau=max(costs(b)[2] for b in cal)
            values,best,_=costs(held)
            feasible=[p for p,z in zip(perms,values) if z-best<=tau+1e-12]
            nearest=[p for p,z in zip(perms,values) if z-best<=1e-12]
            record={"held_board":held,"train":list(train),"cal":cal,"regret_threshold":tau,"true_map_covered":ident in feasible,"feasible_count":len(feasible),"tasks":{}}
            for name,L in tasks.items():
                support=[{L[p[i]] for p in feasible} for i in range(8)]
                near=[{L[p[i]] for p in nearest} for i in range(8)]
                record["tasks"][name]={"issued":sum(len(s)==1 for s in support),"correct":sum(s=={L[i]} for i,s in enumerate(support)),"wrong":sum(len(s)==1 and s!={L[i]} for i,s in enumerate(support)),"full_correct":all(s=={L[i]} for i,s in enumerate(support)),"nearest_correct":sum(s=={L[i]} for i,s in enumerate(near)),"nearest_issued":sum(len(s)==1 for s in near)}
            folds.append(record)
    summary={"valid_recordings":valid,"skipped_recordings":skipped,"common_conditions":len(conditions),"folds":len(folds),"boards":len(boards),"true_map_covered":sum(r["true_map_covered"] for r in folds),"empty":sum(r["feasible_count"]==0 for r in folds),"tasks":{name:{k:sum(r["tasks"][name][k] for r in folds) for k in ["issued","correct","wrong","full_correct","nearest_correct","nearest_issued"]} for name in tasks}}
    summary["tasks_per_property"]=8*len(folds)
    return {"summary":summary,"folds":folds,"limitations":[
       "Post-hoc exploratory choice of assignment-regret score after inspection of the preceding nearest-assignment benchmark; reuse of the previously analyzed five boards; 30 overlapping splits, not 30 independent devices.",
       "Each split trains on two boards, calibrates true-assignment regret on two different boards, and tests on the remaining board. All use known matched gas/concentration conditions.",
       "With exchangeability of whole boards and frozen score, the maximum of two calibration scores gives only a 2/3 marginal coverage guarantee for one future board, not a hard bound or conditional-on-issuance guarantee. The five boards and protocol may violate exchangeability.",
       "Type and heater voltage are separate documented labels; type alone is not functional or safety equivalence.",
       "No physical commands, measured deployment cost, or independent held-out dataset."]}

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("archive",type=pathlib.Path);args=p.parse_args()
    r=analyze(args.archive)
    if args.archive.is_file():
        with args.archive.open("rb") as f: r["archive_sha256"]=hashlib.file_digest(f,"sha256").hexdigest()
    print(json.dumps(r,indent=2,allow_nan=False))
