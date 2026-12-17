#!/usr/bin/env python3
"""EXPLORATORY exposure-window follow-up for UCI Twin Gas Sensor Arrays (Fonollosa, 2016).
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
    if not valid: raise RuntimeError("no valid recordings; inspect source layout")
    med={k:[statistics.median(v[i] for v in rows) for i in range(8)] for k,rows in data.items()}
    perms=list(itertools.permutations(range(8)))
    gases=sorted({g for b,g,c in med})
    boards=sorted({b for b,g,c in med})
    if len(boards)!=5 or len(gases)!=4: raise RuntimeError("incomplete board/gas coverage")
    results=[]
    for a,b in itertools.combinations(boards,2):
        conditions=sorted({(g,c) for d,g,c in med if d==a and (b,g,c) in med})
        for held in gases:
            train=[(g,c) for g,c in conditions if g!=held]
            test=[(g,c) for g,c in conditions if g==held]
            if not train or not test: continue
            # Grounded channel IDs are used ONLY for training the empirical
            # pair-specific discrepancy threshold, and to score held-out mapping.
            # This deliberately counts pair calibration as supervised work.
            tau=max(abs(med[a,g,c][i]-med[b,g,c][i]) for g,c in train for i in range(8))
            D=[[max(abs(med[a,g,c][i]-med[b,g,c][j]) for g,c in test) for j in range(8)] for i in range(8)]
            feasible=[]; best=math.inf; best_count=0; best_id=False
            identity=tuple(range(8))
            for p in perms:
                v=max(D[i][p[i]] for i in range(8))
                if v<=tau: feasible.append(p)
                if v<best-1e-12: best=v; best_count=1; best_id=p==identity
                elif abs(v-best)<=1e-12: best_count+=1
            partial=[sorted({p[i] for p in feasible}) for i in range(8)]
            results.append({"partial_certified":sum(len(x)==1 for x in partial),
              "partial_correct":sum(x==[i] for i,x in enumerate(partial)),
              "partial_wrong":sum(len(x)==1 and x!=[i] for i,x in enumerate(partial)),
              "pair":[a,b],"held_gas":held,"train_conditions":len(train),"test_conditions":len(test),
              "empirical_threshold":tau,"true_mapping_covered":identity in feasible,"feasible_count":len(feasible),
              "unique_correct":feasible==[identity],"unique_wrong":len(feasible)==1 and feasible[0]!=identity,
              "nearest_unique_correct":best_count==1 and best_id})
    summary={"valid_recordings":valid,"skipped_recordings":skipped,"conditions":len(med),"pair_gas_folds":len(results)}
    for k in ["true_mapping_covered","unique_correct","unique_wrong","nearest_unique_correct"]:
        summary[k]=sum(r[k] for r in results)
    summary["abstained"]=sum(r["feasible_count"]!=1 for r in results)
    for k in ["partial_certified","partial_correct","partial_wrong"]:
        summary[k]=sum(r[k] for r in results)
    summary["partial_tasks"]=8*len(results)
    return {"summary":summary,"folds":results,
      "limitations":["EXPLORATORY follow-up on previously inspected folds; not independent confirmation.",
      "Known aligned hardware channels; masking labels is a benchmark, not natural wiring changes.",
      "Pair-specific training threshold uses known channel identities, so it is not calibration-free.",
      "Held-out gas conditions are correlated across folds; empirical threshold is not a certified error bound.",
      "Identity baseline is perfect for this dataset by construction; no deployment savings or actuation claims."]}

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("archive",type=pathlib.Path);p.add_argument("--out",type=pathlib.Path);args=p.parse_args()
    r=analyze(args.archive)
    if args.archive.is_file():
        with args.archive.open("rb") as f: r["archive_sha256"]=hashlib.file_digest(f,"sha256").hexdigest()
    s=json.dumps(r,indent=2,allow_nan=False)
    if args.out: args.out.write_text(s+"\n")
    print(s)
