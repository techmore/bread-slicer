"""Generate model STLs in mm with Python 3.9+ and no dependencies."""
from pathlib import Path
from itertools import product
from collections import Counter
from math import prod
import struct

root = Path(__file__).resolve().parent
# Boxes x0,y0,z0,x1,y1,z1. These are original model dimensions.
parts = {
    'track': [(0,0,0,116,150,4), (0,0,4,4,150,7),
              (78,0,4,82,150,7), (110,0,4,116,150,21)],
    'sled': [(0,0,0,73.2,60,4), (0,0,4,5,60,16), (5,0,4,73.2,4,10)],
    'dummy': [(0,0,0,68,42,19), (5,0,19,63,42,24)],
    'comparator': [(0,0,0,80,12,8),(20,0,8,80,12,10),
                   (40,0,10,80,12,12),(60,0,12,80,12,14)]
}
gaps = (8,10,12,14)
for gap in gaps:
    parts[f'stop-{gap}'] = [(0,0,0,28-gap,150,18)]

def sub(a,b):
    return tuple(x-y for x,y in zip(a,b))

def cross(a,b):
    return tuple(a[i-2]*b[i-1]-a[i-1]*b[i-2] for i in range(3))

def mesh(boxes):
    # Split at every boundary so adjacent faces have matching edges.
    axes = [sorted({v for b in boxes for v in (b[i], b[i+3])}) for i in range(3)]
    def point(idx):
        return tuple(a[j] for a,j in zip(axes,idx))
    cells = {p for p in product(*(range(len(a)-1) for a in axes))
             if any(all(b[i]<=x<b[i+3] for i,x in enumerate(point(p))) for b in boxes)}
    faces = []
    expected = 0
    for p in sorted(cells):
        expected += prod(axes[i][v+1]-axes[i][v] for i,v in enumerate(p))
        for i,s in product(range(3),(-1,1)):
            n = tuple(s if j==i else 0 for j in range(3))
            if tuple(v+d for v,d in zip(p,n)) in cells:
                continue
            corners = []
            for u,v in ((0,0),(1,0),(1,1),(0,1)):
                q = list(p)
                q[i] += int(s>0)
                q[(i+1)%3] += u
                q[(i+2)%3] += v
                corners.append(point(q))
            if s<0:
                corners.reverse()
            for k in (1,2):
                faces.append((n,corners[0],corners[k],corners[k+1]))
    data = bytearray(struct.pack('<80sI', b'Bread study / mm',len(faces)))
    for n,a,b,c in faces:
        data.extend(struct.pack('<12fH', *n,*a,*b,*c,0))
    edges = Counter()
    volume = 0
    for row in struct.iter_unpack('<12fH',data[84:]):
        n,a,b,c = row[:3],row[3:6],row[6:9],row[9:12]
        normal = cross(sub(b,a),sub(c,a))
        assert sum(x*y for x,y in zip(n,normal))>0
        edges.update(((a,b),(b,c),(c,a)))
        volume += sum(x*y for x,y in zip(a,normal))/6
    assert all(count==1 and edges[b,a]==1 for (a,b),count in edges.items())
    assert abs(volume-expected)<0.01
    return data,volume

def assembled(gap,y):
    return [('track',0,0,0), ('stop-'+str(gap),82+gap,0,4),
            ('sled',4.4,y,4), ('dummy',14+gap,y+10,8)]

def check(gap,y):
    groups = []
    for name,x0,y0,z0 in assembled(gap,y):
        boxes = [tuple(v+d for v,d in zip(box,(x0,y0,z0)*2)) for box in parts[name]]
        for a,b in product(boxes,groups):
            assert any(min(a[i+3],b[i+3])-max(a[i],b[i])<1e-6 for i in range(3))
        groups.extend(boxes)
    assert boxes[0][3]==groups[4][0]==82+gap and groups[4][3]==110

if __name__ == '__main__':
    total = 0
    for name,boxes in parts.items():
        data,volume = mesh(boxes)
        (root/'cad'/f'{name}.stl').write_bytes(data)
        total += volume
        print(name,round(volume/1000,2),'cm3')
    for gap,y in product(gaps,range(91)):
        check(gap,y)
    print('364 positions checked. Solid volume, all pieces:',round(total/1000,2),'cm3')
