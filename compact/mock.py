"""Full-size, blade-free fit buck. No motors. Run in compact/."""
import cadquery as cq
import trimesh as tm
import csv
# Measure actual sheet stock first. Allow 0.6 mm total clearance.
T=12.7
gap=T+0.6
A=cq.Assembly(name='Dry_fit')
def slab(x,y,z,a,b,c):
    return cq.Workplane().box(a,b,c).translate((x,y,z))
def add(name,shape,color):
    A.add(shape,name=name,color=cq.Color(*color))
wood=(.78,.58,.32)
add('Floor',slab(0,0,T/2,1140,520,T),wood)
def foot(width):
    p=slab(0,0,2,width,50,4)
    for sign in (-1,1):
        p=p.union(slab(sign*(gap/2+2),0,20,4,50,32))
    return p.edges('|Z').fillet(1.6)
clips=[]
for i,x in enumerate([-543,-75,75,543]):
    w=foot(48)
    for j,y in enumerate([-200,200]):
        add(f'Clip {i}-{j}',w.translate((x,y,T)),(.02,.39,.35))
    add(f'Upright {i}',slab(x,0,T+114,T,520,220),wood)
for s in [-1,1]:
    add(f'Viewing panel {s}',slab(s*309,0,T+225.18,492,518,2.36),(.4,.76,.84,.32))
# Coupon has identical throat and a shortened length.
for name,w in [('panel-foot',foot(48)),('slot-coupon',foot(48).intersect(slab(0,0,18,50,12,38)))]:
    path='prints/'+name+'.stl'
    cq.exporters.export(w,path)
    m=tm.load(path)
    assert m.is_volume
    print(name,m.volume/1000,m.extents)
A.save('DryFit.step')
rows=[]
def rectangle(sheet,n,x,y,w,h):
    assert x+w<=1200 and y+h<=600
    for old in rows:
        a,_,X,Y,W,H=old
        assert sheet!=a or x>=X+W+4 or X>=x+w+4 or y>=Y+H+4 or Y>=y+h+4
    rows.append((sheet,n,x,y,w,h))
rectangle('Birch A','Floor',0,0,1140,520)
for i in range(4):rectangle('Birch B',f'Upright {i}',i*224,0,220,520)
for i in range(2):
    rectangle('Birch B',f'Loose paddle {i}',896,i*186,110,182)
    rectangle('Acrylic',f'Window {i}',i*496,0,492,518)
with open('cuts.csv','w') as f:
    w=csv.writer(f,lineterminator='\n');w.writerow(['Stock','Part','X mm','Y mm','Along sheet mm','Across sheet mm']);w.writerows(rows)
