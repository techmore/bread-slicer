from build import parts,assembled,root
from html import escape

svg=['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 610" width="1120" height="610">
<rect width="1120" height="610" fill="#f6f5ee"/>
<g font-family="Arial, sans-serif" fill="#123844">''']
def label(x,y,s,size=16,weight=400,col='#123844'):
    svg.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{col}">{escape(s)}</text>')
def pt(x,y,z):
    return f'{395+2.58*(x-y):.2f},{346+1.28*(x+y-133)-2.9*z:.2f}'
def box(b,palette):
    x,y,z,X,Y,Z=b
    a,c,d,e=pt(x,y,Z),pt(X,y,Z),pt(X,Y,Z),pt(x,Y,Z)
    for pts,col in zip([[e,d,pt(X,Y,z),pt(x,Y,z)],[c,d,pt(X,Y,z),pt(X,y,z)],[a,c,d,e]],palette):
        svg.append(f'<polygon points="{" ".join(pts)}" fill="#{col}" stroke="#193744" stroke-width="1.2" stroke-linejoin="round"/>')
label(40,42,'BREAD SLICER     /     MECHANISM STUDY                                         01    •    BENCH MODEL',14,700,'#14776f')
label(40,91,'How the carriage sets up a slice',38,700)
label(40,121,'Hand-driven demonstration   /   116 × 150 mm base   /   no cutting edge',18)
colors=['69818b 455e6d c8d6d8','19887f 12665d 52c5b2','31526c 17374b 507690','d78935 b5672a ffc670']
items=assembled(12,40)
for i,j in [(0,0),(0,1),(0,2),(2,0),(2,2),(2,1),(3,0),(3,1),(1,0),(0,3)]:
    name,x,y,z=items[i]
    box([a+b for a,b in zip(parts[name][j],(x,y,z)*2)],colors[i].split())
for i,(head,body) in enumerate([('Track','Two rails guide 90 mm of travel.'),('Stop insert','Seat against the tall outer wall.'),('Sliding carriage','Move by hand along the rails.'),('Dummy loaf','Slide sideways to meet the stop.')]):
    y=184+i*74
    svg.append(f'<rect x="754" y="{y-15}" width="20" height="20" fill="#{colors[i].split()[0]}"/>')
    label(790,y,head,21,700)
    label(790,y+26,body,17)
label(750,498,'12 mm example',22,700)
label(750,525,'28 mm channel − 16 mm insert',18)
label(750,551,'= 12 mm beyond the rail edge',18)
label(40,577,'Independent model   /   No parts fit onto the powered appliance.',16,700)
svg.append('</g></svg>')
(root/'docs/model.svg').write_text('\n'.join(svg))
