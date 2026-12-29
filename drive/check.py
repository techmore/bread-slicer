"""Independent check of the analytical motion and catalog subtotals."""
import csv
from decimal import Decimal
from math import sin,cos,sqrt,pi,hypot
rows=list(csv.DictReader(open('candidates.csv')))
assert len(rows)==17 and len(set(r['Supplier SKU'] for r in rows))==17
for r in rows:
    assert int(r['Quantity'])*Decimal(r['Unit USD'])==Decimal(r['Extended USD'])
    assert r['Link'].startswith('https://')
assert sum(Decimal(r['Extended USD']) for r in rows)==Decimal('660.83')
values=[[],[]]
for j in range(3601):
    t=j*pi/1800
    for i,s in enumerate([-1,1]):
        y=s*sqrt(128)*cos(t)
        z=s*sqrt(128)*sin(t)
        h=z+sqrt(134**2-(s*13-y)**2)
        assert abs(hypot(s*13-y,h-z)-134)<1e-8
        values[i].append(h)
for v in values:
    print('Vertical travel in mm:',max(v)-min(v))
    assert 22.7<max(v)-min(v)<22.8
for f,expected in [(0,0),(.5,250),(1,0)]:
    assert abs(125*(1-cos(2*pi*f))-expected)<1e-8
print('17 price extensions and geometry equations checked. No fabrication validation.')
