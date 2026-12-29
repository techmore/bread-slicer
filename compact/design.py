"""Café 48 • study A. Python 3.12, CadQuery 2.6.1, trimesh 5.2.6.
Run from compact/. Coordinates in mm. X feed, Y rear, Z up.
"""
import cadquery as cq, trimesh as tm, numpy as np, csv, json, math
from pathlib import Path
A=cq.Assembly(name="Cafe48")
groups={}; items=[]; scene=tm.Scene()
teal='116965'; dark='183743'; metal='b5c5cb'; steel='778c96'; light='e8ede7'
amber='f39840'; black='263038'; clear='84bacc'
def box(x,y,z,a,b,c,r=0):
    w=cq.Workplane().box(a,b,c)
    if r:w=w.edges().fillet(r)
    return w.val().translate((x,y,z))
def rod(x,y,z,r,h,d=(0,0,1)):
    return cq.Solid.makeCylinder(r,h,tuple(v-h*k/2 for v,k in zip((x,y,z),d)),d)
Y=(0,1,0); X=(1,0,0)
def put(name,col,shape,alpha=1):
    idx=len(items)+1
    name=f'{idx:03} '+name
    assert shape.isValid() and shape.Volume()>0,name
    rgba=[int(col[i:i+2],16) for i in (0,2,4)]+[int(alpha*255)]
    if G not in groups:groups[G]=cq.Assembly(name=G)
    groups[G].add(shape,name=name,color=cq.Color(*[i/255 for i in rgba]))
    from OCP.BRepMesh import BRepMesh_IncrementalMesh
    BRepMesh_IncrementalMesh(shape.wrapped,.12,False,.21,False)
    vs,fs=shape.tessellate(.15,.21)
    m=tm.Trimesh([p.toTuple() for p in vs],fs)
    m.visual=tm.visual.TextureVisuals(material=tm.visual.material.PBRMaterial(
        baseColorFactor=rgba,metallicFactor=.25,roughnessFactor=.48,
        alphaMode='BLEND' if alpha<1 else 'OPAQUE',doubleSided=True))
    scene.add_geometry(m,node_name=name,geom_name=name)
    items.append((G,name,col,alpha,shape,m))
def B(n,k,*v):put(n,k,box(*v))
def R(n,k,*v):put(n,k,rod(*v))
def printpart(n,shape):
    # Print coordinates are local to the plate, never assembled coordinates.
    b=shape.BoundingBox()
    target='prints/'+n+'.stl'
    shape.translate((-b.xmin,-b.ymin,-b.zmin)).exportStl(target,.04,.13)
    m=tm.load(target)
    m.merge_vertices(digits_vertex=5)
    m.update_faces(m.nondegenerate_faces())
    m.export(target)
    assert tm.load(target).is_volume
    print(n,round(m.volume/1000,2),'cm3')
G='01 Chassis'
for x in (-507,507):
    for y in (-208,208):
        R('Elastomer foot',black,x,y,9,26,18)
        R('Foot seat',steel,x,y,21,21,6)
B('Bottom pan',dark,0,0,27,1140,520,6,2)
for s in (-1,1):
    B('End shell',light,566*s,0,79,8,520,98,3)
    B('Dry bay divider',steel,s*117,0,75,4,504,90)
    B('Service fascia',teal,s*341,-256,77,442,8,94,3)
    put('Deck support',dark,box(s*284,0,123,556,504,6).cut(rod(s*520,222,123,6,10)).cut(rod(s*67,222,123,6,10)))
B('Rear panel',steel,0,257,77,1120,6,94)
G='02 Food path'
for s in (-1,1):
    B('Lift out deck',metal,280*s,-5,129,552,364,6,2)
    B('Rear curb',steel,286*s,175,145,540,4,26,1)
    B('Front curb',steel,286*s,-184,145,540,4,26,1)
# Removable drawer below the 8 mm wide well
G='03 Crumb drawer'
B('Crumb pan',metal,0,-33,37,220,436,3)
for s in (-1,1):B('Drawer side',metal,s*108.5,-33,67,3,436,57)
B('Drawer back',metal,0,183,67,214,4,57)
B('Drawer fascia',dark,0,-256,76,232,8,92,3)
pull=box(0,0,4,148,30,8,2)
for x in [-58,58]:
    pull=pull.fuse(box(x,0,17,22,24,24)).cut(rod(x,0,21,2.75,22))
pull=pull.clean()
printpart('pull-mockup',pull)
# local Z points backwards into the panel
put('Pull mockup - metal in service',amber,pull.rotate((0,0,0),X,-90).translate((0,-289,76)))
for s in (-1,1):
    G='04 Feed' if s<0 else '05 Follower'
    x=s*180
    put('Guide extrusion',steel,box(s*301,215,140,502,58,28,3).cut(rod(s*520,222,140,6,42)).cut(rod(s*67,222,140,6,42)))
    B('Linear rail',metal,s*301,195,160,502,13,12,2)
    for j in (67,520):
        R('Synchronous pulley',dark,s*j,222,170,15.9,26)
    for j in (-1,1):B('Belt run',black,s*293.5,222+j*17,170,453,2,17)
    B('Bearing carriage',teal,x+s*53,194,177,50,20,22,3)
    B('Belt tab',amber,x+s*53,199,190.5,24,23,5,1)
    B('Over curb bridge',steel,x,138.25,201,18,94.5,16,3)
    B('Offset arm',steel,x+s*26.5,190,201,71,9,16,1)
    B('Floating paddle',metal,x,0,190,9,182,110,4)
    B('Compliant face',teal,x-s*7,0,190,5,176,102,2)
    for j in (-1,1):
        R('Guide pin',metal,x+s*10,j*62,192,6,11,X)
        R('Home or limit target sensor',amber,s*(287+j*215),244,174,4,35.5,X)
    B('STP-MTR-23079 envelope',black,s*520,222,76.5,57,57,74,4)
    R('Shaft envelope',steel,s*520,222,137.75,3.2,38.5)
    B('Motor flange',steel,s*520,222,116,57,57,5,1)
    R('Encoder stub',steel,s*67,222,132,4,44)
    R('Feedback encoder envelope',dark,s*67,222,81,29,58)
    B('Belt cover',dark,s*305,233,196,497,38,4,1)
G='06 Cutter' 
for s in (-1,1):
    B('Portal leg',teal,0,s*222,249,80,54,206,6)
    B('Guide column',steel,0,s*191,249,32,8,206,2)
    B('Saw slide',dark,0,s*180,318,12,14,28,2)
    B('Guarded leg shoe',dark,0,s*222,137,94,62,18,4)
B('Fixed tension bridge',steel,0,0,341,20,346,14,3)
B('Serrated strip envelope - parked',metal,0,0,311,1.2,346,22)
B('Head bed',dark,0,0,358,136,500,12,4)
for s in (-1,1):
    R('Lift screw envelope',metal,0,s*208,397,8,66)
    R('Lift hub',steel,0,s*208,433,19,6)
B('Saw drive RFQ envelope',black,0,0,403,104,256,76,8)
for s in (-1,1):B('Transfer drive',steel,0,s*161,401,64,62,52,4)
# hollow removable service cap
cap=box(0,0,409,150,514,114,12).cut(box(0,0,404,142,506,116,9))
put('Service hood',teal,cap)
for i in range(7):B('Cap rib',dark,-45+i*15,145,467,7,124,2,.95)
G='07 Guards'
for s in (-1,1):
    x=s*323
    for y in (-256,256):put('Clear face',clear,box(x,y,242,492,6,220,2),.22)
    put('Clear end',clear,box(s*567,0,242,6,506,220,2),.22)
    put('Clear lid',clear,box(x,0,355,492,518,6,2),.24)
    for j in (-1,1):
        B('Lid edge',dark,x,245*j,363,492,22,10,4)
        R('Hinge',steel,x+j*155,267,355,8,64,X)
        B('Handle post',dark,x+j*74,-220,376,16,22,36,4)
    B('Lid grip',teal,x,-220,404.5,180,30,21,8)
    B('Guard lock allowance',amber,s*130,-228,225,98,42,58,4)
    B('Lock tongue allowance',steel,s*130,-239,303,22,12,98)
for y in (-256,256):B('Center shield',dark,0,y,240,154,6,224,2)
for s in (-1,1):put('Tunnel roof',clear,box(s*58,0,344,38,386,5,1),.35)
G='08 Controls'
for s in (-1,1):
    B('Electronics tray',steel,s*300,0,34,342,328,8,2)
    B('STP-DRV-4830 envelope',black,s*390,55,76,120,110,76,3)
for x,n,w,c in [(-275,'PSRS-24-120',95,metal),(-175,'C2-01CPU and C2-14D2',86,dark),(186,'Safety relay reserve',90,amber),(280,'Safety expansion',86,steel)]:
    B(n,c,x,35,76,w,156,76,3)
B('HMI bezel',black,336,-266,78,145,12,98,5)
B('EA3-T4CL screen',dark,336,-273,78,115,2,67)
for i in range(4):B('Thickness preset',amber if i==2 else teal,295+i*27,-275,74,22,2,26)
for x,k,r in [(456,'1ca877',14),(518,'dc3929',22)]:
    R('Button collar','ffbd22' if r==22 else black,x,-265,78,r+7,10,Y)
    R('Operator',k,x,-281,78,r,22,Y)
for i in range(11):B('Service louver',dark,-498+14*i,-261,77,6,2,49,.9)
# Sealed external badge mockup
badge=box(0,0,2,155,42,4,1.8)
for x in (-68,68):badge=badge.cut(rod(x,0,2,2.2,8))
printpart('badge-blank',badge)
put('Identification panel',light,badge.rotate((0,0,0),X,90).translate((-223,-260,76)))
for x in (-291,-155):R('Badge screw',dark,x,-265,76,3,2,Y)
# Sensing and sanitary separation provisions
for s in (-1,1):
    B('Top mounted travel sensing window',black,s*100,0,362,34,58,8,3)
    B('Paddle force interface',amber,s*188,0,191,7,65,45,3)
    B('Drawer presence sensor',black,s*99,190,76,20,10,12,1)
G='09 Sample'
# Rounded batard surrogate, two ends against the compliant faces
put('340 mm loaf proxy','d68b43',box(0,0,194,340,172,124,55))
for name,sub in groups.items():A.add(sub)
A.save('Cafe48.step')
# GLB convention Y up
scene.apply_transform(tm.transformations.rotation_matrix(-math.pi/2,[1,0,0]))
scene.export('Cafe48.glb')
data=[]
with open('parts.csv','w') as f:
    w=csv.writer(f,lineterminator="\n");w.writerow(['Group','Component','X mm','Y mm','Z mm','Size X','Size Y','Size Z'])
    for group,name,col,a,shape,m in items:
        b=cq.Shape.cast(shape.wrapped).copy(mesh=False).BoundingBox()
        w.writerow([group,name,*[round(n,2) for n in (*b.center.toTuple(),b.xlen,b.ylen,b.zlen)]])
        data.append([group,name,col,a,np.round(m.vertices,3).flatten().tolist(),m.faces.flatten().tolist()])
Path('geometry.json').write_text(json.dumps(data,separators=(',',':')))
print('parts',len(items))
from itertools import combinations
failures=[]
for a,b in combinations(items,2):
    lo,hi=a[-1].bounds; L,H=b[-1].bounds
    if min(np.minimum(hi,H)-np.maximum(lo,L))>0.001:
        v=a[-2].intersect(b[-2]).Volume()
        if v>.001:failures.append((a[1],b[1],round(v,1)))

assert not failures,failures
# Check simple rectilinear swept bounds for the principal translations.
def sweep(targets,stationary,displacement):
    conflicts=[]
    for a in targets:
        lo,hi=a[-1].bounds
        for b in stationary:
            L,H=b[-1].bounds
            if min(np.minimum(hi+np.maximum(0,displacement),H)-np.maximum(lo+np.minimum(0,displacement),L))>0.001:
                conflicts.append((a[1],b[1]))
    print('Sweep',displacement,conflicts)
    return conflicts
moving=['Bearing carriage','Belt tab','Over curb bridge','Offset arm','Floating paddle','Compliant face','Guide pin','Paddle force']
for sign,prefix in [(-1,'04'),(1,'05')]:
    selected=[a for a in items if (a[0].startswith(prefix) or (a[1][4:].startswith('Paddle force') and sign*a[-1].bounds[0,0]>0)) and any(a[1][4:].startswith(k) for k in moving)]
    stationary=[a for a in items if a not in selected and a[0]!='09 Sample']
    for offset in [-146.5,273.5]:
        assert not sweep(selected,stationary,[offset*sign,0,0])
knife=[a for a in items if 'Saw slide' in a[1] or 'Serrated strip' in a[1]]
assert not sweep(knife,[a for a in items if a not in knife and a[0]!='09 Sample'],[0,0,-171])
print('Nominal translation checks passed')
