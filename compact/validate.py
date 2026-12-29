"""Run after design.py and mock.py."""
import cadquery as cq, csv, trimesh as tm
from decimal import Decimal
from pathlib import Path
def rows(file):
    return list(csv.DictReader(open(file+'.csv')))
for f,n in [('Cafe48',169),('DryFit',15)]:
    model=cq.importers.importStep(f+'.step')
    count=len(model.solids().vals())
    print(f,count)
    assert count==n
assert len(tm.load('Cafe48.glb',force='scene').geometry)==169
assert len(rows('parts'))==169
for name in ['catalog','materials']:
    data=rows(name)
    for r in data:
        assert Decimal(r['Extended_USD'])==Decimal(r['Unit_USD'])*int(r['Qty'])
        assert ' ' not in r['Product_url'] and r['Product_url'].startswith('https://')
    print(name,sum(Decimal(r['Extended_USD']) for r in data))
for key in ('Low_USD','High_USD'):
    x=[int(r[key]) for r in rows('allowances')]
    print(key,'hardware',2227+sum(x[:-1]),'with labor',2227+sum(x))
meshes=[]
for f in Path('prints').glob('*.stl'):
    if f.stem=='foot-set':continue
    m=tm.load(f)
    assert m.is_volume and max(m.extents)<160
    if f.stem=='panel-foot':
        for i in range(8):meshes.append(m.copy().apply_translation([i%4*55,i//4*60,0]))
plate=tm.util.concatenate(meshes)
plate.apply_translation(-plate.bounds[0])
plate.export('prints/foot-set.stl')
assert tm.load('prints/foot-set.stl').is_volume
print('Foot plate',plate.extents)
