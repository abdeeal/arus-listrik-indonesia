import csv,json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
keys='coal gas oil hydro biofuel other_renewable_exc_biofuel solar wind'.split()
rows=[]
with (root/'data/owid-energy-data.csv').open() as f:
 for r in csv.DictReader(f):
    if r['country']=='Indonesia' and 2014<=int(r['year'])<=2024:
        values=[float(r[k+'_electricity']) for k in keys]
        total=float(r['electricity_generation'])
        green=float(r['renewables_electricity'])
        assert abs(sum(values)-total)<0.02 and abs(sum(values[3:])-green)<0.02
        rows.append(dict(year=int(r['year']),total=total,green=green,values=values))
assert [r['year'] for r in rows]==list(range(2014,2025))
(root/'src/data.js').write_text('const rows = '+json.dumps(rows,indent=2)+';\n')
