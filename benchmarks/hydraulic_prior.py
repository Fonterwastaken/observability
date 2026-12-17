"""Audit sparse-reference assumptions using published hydraulic rig labels.
Run: python3 benchmarks/hydraulic_prior.py path/to/profile.txt
Source: Helwig, Pignanelli, Schütze (2015), UCI DOI 10.24432/C5CW21, CC BY 4.0.
Mirror: https://github.com/luishpinto/cm-hydraulic-data-set/blob/master/profile.txt
Observed mirror blob SHA-1: 2e6d48cf40bf129168f9e5fca316279be8d00c47.
No raw records are redistributed here; this is a label audit, not a sensor inference experiment.
"""
from pathlib import Path
import sys, hashlib, json
raw=Path(sys.argv[1]).read_bytes()
blob=hashlib.sha1(f"blob {len(raw)}\0".encode()+raw).hexdigest()
rows=[list(map(int,l.split())) for l in raw.decode().splitlines() if l.strip()]
assert len(rows)==2205 and all(len(r)==5 for r in rows)
allowed=[{3,20,100},{73,80,90,100},{0,1,2},{90,100,115,130},{0,1}]
assert all(all(x in allowed[i] for i,x in enumerate(r)) for r in rows)
reference=[100,100,0,130]
counts=[0]*5
stable=[0]*5
adjacent=[0]*5
for i,r in enumerate(rows):
    k=sum(a!=b for a,b in zip(r[:4],reference))
    counts[k]+=1
    if r[4]==0: stable[k]+=1
    if i: adjacent[sum(a!=b for a,b in zip(r[:4],rows[i-1][:4]))]+=1
print(json.dumps({"rows":len(rows),"git_blob_sha1":blob,"reference":reference,
                  "changed_vs_healthy":counts,"stable_changed_vs_healthy":stable,
                  "changed_vs_previous":adjacent},indent=2))
