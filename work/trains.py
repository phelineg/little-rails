"""Parametric exteriors for Little Rails. x runs towards the front, y up, z across.
Dimensions in metres. d is distance aft of the foremost point."""
import bpy, bmesh, os, math, sys
from pathlib import Path
from math import sin, cos, pi, sqrt, atan2
from mathutils import Vector
from functools import lru_cache
os.chdir(Path(__file__).parent)
bpy.ops.wm.read_factory_settings(use_empty=True)
mats={}
def start(name):
    global group,pts,faces,cols,smooth
    group=name
    pts=[];faces=[];cols=[];smooth=[]
def face(c,*p,soft=False):
    faces.append(list(range(len(pts),len(pts)+len(p))))
    pts.extend(p);cols.append(c);smooth.append(soft)
def finish(offset=(0,0,0)):
    mesh=bpy.data.meshes.new(group)
    mesh.from_pydata([(x,-z,y) for x,y,z in pts],[],faces)
    keys=list(dict.fromkeys(cols))
    for k in keys:
        if k not in mats:
            m=bpy.data.materials.new('#'+k)
            m.diffuse_color=tuple((v/255)**2.2 for v in bytes.fromhex(k))+(1,)
            m.metallic=.63 if k in [steel,silver,bright,gun,trim,alloy] else .15
            m.roughness=.14 if k in [glass,tint] else .32
            mats[k]=m
        mesh.materials.append(mats[k])
    obj=bpy.data.objects.new(group,mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.location=offset
    for f,c,sm in zip(mesh.polygons,cols,smooth):
        f.material_index=keys.index(c);f.use_smooth=sm
    bm=bmesh.new();bm.from_mesh(mesh)
    bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.00006)
    bm.to_mesh(mesh);bm.free();mesh.update()
    print(group,len(mesh.vertices),'vertices',len(mesh.polygons),'faces')
    return obj
black='10151b';rubber='20242a';iron='313439';gun='45494d';silver='bfc6c9';bright='e2e8eb'
steel='838b91';alloy='929ca3';trim='69727a';glass='162735';tint='24313c';white='f5f4f0'
grey='5e646c';carbon='343941';smoke='43494e';red='d81848';berry='b81342';amber='e2a72f';green='08ba79'
lamp='ffeac0';tail='ff2330'
def pairs(row):
    return zip(row,row[1:])
def ring(row):
    return zip(row,row[1:]+row[:1])
def grid(c,rows,soft=True):
    for a,b in pairs(rows):
        for i in range(len(a)-1):face(c,a[i],a[i+1],b[i+1],b[i],soft=soft)
def join(c,a,b,soft=False):
    for i in range(len(a)):face(c,a[i-1],a[i],b[i],b[i-1],soft=soft)
def box(c,x,y,z,l,h,w):
    a,b=[[(x+l*i/2,y+h*j/2,z+w*k/2) for j,k in [(-1,-1),(-1,1),(1,1),(1,-1)]] for i in [-1,1]]
    face(c,*reversed(a));face(c,*b);join(c,a,b)
def bar(c,a,b,r,n=8,R=None):
    v=Vector(b)-Vector(a)
    if v.length<1e-6:return
    u=v.orthogonal().normalized()
    w=v.normalized().cross(u)
    A,B=[[tuple(Vector(p)+r0*(u*cos(t*2*pi/n)+w*sin(t*2*pi/n))) for t in range(n)] for p,r0 in [(a,r),(b,R or r)]]
    face(c,*reversed(A));face(c,*B);join(c,A,B,True)
def seq(a,b,n):return [a+(b-a)*i/n for i in range(n+1)]
def clamp(t):return min(1,max(0,t))
def lerp(a,b,t):return a+(b-a)*t
def curve(a,b,t):
    t=clamp((t-a)/(b-a))
    return t*t*(3-2*t)
def rect(w,h,r):
    r=min(r,w*.4999,h*.4999)
    return [(i*(w/2-r)+r*cos(t),j*(h/2-r)+r*sin(t)) for k,(i,j) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for t in seq(k*pi/2,(k+1)*pi/2,4 if r>.036 else 2)]
def pane(c,x,y,z,w,h,r=.05,slant=0):
    face(c,*[(x+dx+slant*dy,y+dy,z) for dx,dy in rect(w,h,r)])
def strip(c,points,width=.012):
    for a,b in pairs(points):bar(c,a,b,width,5)
def side(c,s,d,y,W,w,h,r=.05,slant=0):pane(c,-d,y,s*W,w,h,r,slant)
@lru_cache(None)
def glyphs(string):
    # Built-in Blender Bfont curves converted to solid decal triangles.
    cu=bpy.data.curves.new('text','FONT');cu.body=string;cu.resolution_u=4;cu.fill_mode='BOTH'
    ob=bpy.data.objects.new('text',cu);bpy.context.scene.collection.objects.link(ob)
    dg=bpy.context.evaluated_depsgraph_get();ev=ob.evaluated_get(dg);mesh=ev.to_mesh();mesh.calc_loop_triangles()
    vs=[v.co.xy.copy() for v in mesh.vertices]
    x0,y0=map(min,zip(*vs));x1,y1=map(max,zip(*vs))
    t=[((x-x0)/(x1-x0)-.5,(y-y0)/(y1-y0)-.5) for x,y in vs]
    result=[[t[i] for i in f.vertices] for f in mesh.loop_triangles]
    ev.to_mesh_clear();bpy.data.objects.remove(ob,do_unlink=True);bpy.data.curves.remove(cu)
    return result
def text(c,string,P,x,y,w,h,slant=0):
    for tri in glyphs(string):face(c,*[P(x+u*w+v*slant*h,y+v*h) for u,v in tri])
def flat(s,d,h,W):
    return lambda x,y:(-d+s*x,h+y,s*W)
def sj(c,P,w,letters=True):
    # The two curved wing strokes have different contours.
    def p(x,y):return P(w*x,w*y)
    if letters:text(c,'SJ',p,0,.135,.282,.206,.16)
    for s in [-1,1]:
        for level in [0,1]:
            data=[]
            for t in seq(0,1,25):
                x=t*(.5 if level else .411)
                y=(-.274 if not level else -.168)+.178*curve(.05,.69,t)
                thickness=(.070 if not level else .073)*(1-.99*curve(.77,1,t))
                data.append([p(s*x,y),p(s*x,y+thickness)])
            grid(c,data,False)
def inoui(P,k,bright=False):
    # Asymmetric wordmark on the two flanks.
    c=white if bright else '343736'
    def p(x,y):return P(k*x,k*y)
    def line(col,x,y,w,h):face(col,p(x,y),p(x+w,y),p(x+w,y+h),p(x,y+h))
    def arc(col,x,y,r,t,a,b):
        grid(col,[[p(x+q*cos(theta),y+q*sin(theta)) for q in (r,r+t)] for theta in seq(a,b,24)],False)
    text(c,'TGV',p,-.504,.237,.386,.134)
    arc(berry,0,0,.223,.087,0,2*pi)
    for s,C in [(-1,c),(1,berry)]:
        line(C,.715*s,-.144,.069*s,.29)
        arc(berry,.75*s,.205*s,0,.049,0,2*pi)
        arc(C,.504*s,.023*s,.073,.075,pi if s==1 else 0,2*pi if s==1 else pi)
        for X in [.356,.577]:line(C,X*s,.023*s,.075*s,.183*s)
def bogie(d,pitch=2.6):
    x=-d
    box(black,x,.6,0,pitch+1.16,.65,2.1)
    for u in (-1,1):
        a=x+pitch*.5*u
        bar(iron,(a,.46,-1.06),(a,.46,1.06),.14,8)
        for s in (-1,1):
            for w,r,c in [(.94,.454,steel),(1.016,.422,rubber),(1.055,.33,gun),(1.106,.215,black)]:
                bar(c,(a,.47,(w-.103)*s),(a,.47,w*s),r,16)
            for k in range(6):
                fastener(s,-a-.076*cos(k*pi/3),.48+.076*sin(k*pi/3),1.312,.013)
            box(iron,a,.54,s*1.14,.42,.42,.23)
            bar(steel,(a,.48,s*1.23),(a,.48,s*1.29),.159,12)
            bar(gun,(a,.48,s*1.29),(a,.48,s*1.306),.107,8)
            box(iron,a-u*.4,.65,s*1.15,.62,.126,.19)
            for i in range(5):bar(trim,(a-u*.43,.69+i*.065,s*1.18),(a-u*.43,.726+i*.065,s*1.18),.111,8)
            bar(alloy,(a,.8,s*1.26),(a+.36*u,1.03,s*1.26),.046)
    for s in (-1,1):
        box(iron,x,.56,s*1.125,pitch-.93,.41,.186)
        box(trim,x,.76,s*1.24,pitch-.98,.092,.057)
        bar(iron,(x,.78,s*.98),(x,1.12,s*.98),.286,12)
        for y in [.85,.94,1.03]:bar(black,(x,y,s*.98),(x,y+.025,s*.98),.302,12)
        bar(silver,(x-.28,.64,s*1.301),(x+.87,1.12,s*1.301),.04)
        box(rubber,x,.52,s*1.26,.39,.33,.13)
        box(amber,x,.53,s*1.336,.14,.08,.04)
def skirt(d0,d1,W):
    x=-(d0+d1)/2;l=d1-d0
    box(iron,x,.78,0,l,.79,2*(W-.19))
    for s in (-1,1):
        for a,b in pairs(seq(-d1,-d0,max(2,round(l/1.53)))):
            q=lambda x,y:(x,y,s*(W-.19+.185*clamp((y-.33)/.67)))
            face(trim,q(a,.35),q(a,1.12),q(b-.022,1.12),q(b-.022,.35))
            for z in [a+.106,b-.122]:box(iron,z,.98,s*(W-.011),.062,.037,.019)
            if a<-d0-l*.59 and a>-d0-l*.83:
                for y in seq(.54,.91,9):
                    face(gun,q(a+.16,y),q(b-.19,y),q(b-.19,y+.02),q(a+.16,y+.02))
def pan(d,h,raised=True):
    x=-d;link='32625c' if not fr else '42484f'
    for z in [-.48,.48]:
        for t in [-.83,.83]:
            bar(iron,(x+t,h,z),(x+t,h+.22,z),.086)
            for k in range(3):bar('64443c',(x+t,h+.072*k,z),(x+t,h+.072*k+.047,z),.13)
        box(trim,x,h+.224,z,2.82,.102,.107)
    y=h+.27;Y=5.52 if raised else h+.55
    for s in [-1,1]:
        bar(link,(x-.85,y,s*.38),(x+.95,(y+Y)/2,s*.32),.072)
        bar(link,(x+.95,(y+Y)/2,s*.32),(x-.94,Y-.084,s*.48),.043)
        bar(link,(x+.95,(y+Y)/2,-s*.32),(x-.46,Y-.246,s*.48),.023)
        bar(iron,(x-.94,Y-.085,.44*s),(x-.94,Y-.085,.82*s),.052)
        bar(iron,(x-.94,Y-.085,.82*s),(x-.94,Y-.31,1.09*s),.034)
        bar(black,(x-.94+s*.112,Y,-.83),(x-.94+s*.112,Y,.83),.034)
    bar(link,(x+.95,(y+Y)/2,-.44),(x+.95,(y+Y)/2,.44),.054)
    bar(iron,(x-.94,Y-.085,-.79),(x-.94,Y-.085,.79),.058)
def gang(d,W,H):
    box(black,-d,2.1,0,.54,H-1.42,W*1.64)
    for i in range(5):
        box(gun,-d-.18+i*.09,H*.5+.4,0,.049,H-1.14,W*1.81)

def sample(keys,d):
    for i,((t0,*a),(t1,*b)) in enumerate(pairs(keys)):
        if d<=t1:
            t=clamp((d-t0)/(t1-t0))
            before=keys[max(0,i-1)];after=keys[min(i+2,len(keys)-1)]
            values=[]
            for j,(A,B) in enumerate(zip(a,b)):
                m=(B-before[j+1])/(t1-before[0])*(t1-t0)
                n=(after[j+1]-A)/(after[0]-t0)*(t1-t0)
                if i>0 and (A-before[j+1])*(B-A)<=0:m=0
                if i+2<len(keys) and (after[j+1]-B)*(B-A)<=0:n=0
                values.append(lerp(A,B,t*t*(3-2*t))+t*(1-t)*((1-t)*m-t*n))
            return values
    return keys[-1][1:]
# Distance from tip, crown, sill, half-beam, shoulder radius.
x2profile=[
 (0,1.08,1.04,.73,.02),(.032,1.19,.96,.874,.078),(.126,1.34,.842,.965,.13),
 (.31,1.535,.748,1.059,.165),(.75,1.94,.701,1.20,.20),(1.36,2.50,.706,1.351,.24),
 (2.31,3.368,.744,1.468,.30),(2.65,3.65,.78,1.504,.352),(3.1,3.888,.847,1.525,.46),
 (3.68,3.98,.96,1.525,.525),(4.36,3.992,1.027,1.525,.545),(5.4,3.992,1.027,1.525,.55)]
duplexprofile=[
 (0,1.108,.751,.106,.066),(.025,1.201,.637,.431,.135),(.087,1.273,.569,.658,.192),
 (.24,1.399,.53,.857,.277),(.48,1.546,.525,.996,.335),(.91,1.77,.535,1.122,.417),
 (1.45,2.014,.553,1.244,.491),(2.02,2.19,.56,1.329,.52),(2.55,2.339,.626,1.384,.543),
 (3.05,2.536,.724,1.412,.566),(4.3,3.41,.907,1.444,.643),(4.95,3.807,.98,1.448,.694),
 (5.55,4.031,1.037,1.448,.743),(6.38,4.085,1.044,1.448,.76),(6.91,4.085,1.044,1.448,.76)]
def shape(d):
    return sample(duplexprofile if fr else x2profile,d)
def top(d,u,lift=0):
    h,b,w,r=shape(d)
    f=min(1.,abs(u))
    drop=r*(1-sqrt(max(0,1-f**(4.6 if fr else 8.3))))
    return (-d,h-drop+lift,w*u)
def along(s,d,y,lift=.0):
    return (-d,y,s*(shape(d)[2]+lift))
def shell(L):
    profile=duplexprofile if fr else x2profile
    end=profile[-1][0]
    D=sorted(set([v[0] for v in profile]+seq(.025,end,65)+[end+.45,L-.19]+([.109,.11,.115,.124,.135,.158,.176,.2,.222] if fr else [])))
    for s in [-1,1]:
        last=None
        for d in D:
            h,b,w,r=shape(d)
            # Vary mask width and the slim red return around the cab.
            if fr:
                a=.018+.782*(1-(1-clamp((d-.109)/.64))**1.36)**.34-.076*curve(1.3,2.7,d)+.04*curve(2.8,4.6,d)
                edge=(.008+.105*curve(.65,1.8,d))*(1-curve(3.64,5.25,d))
                U=seq(0,a,9)+[a+edge]+seq(a+edge,1,6)[1:-1]+[.987,.997,1]
                row=[top(d,u*s) for u in U]
                C=[carbon if .109<d<5.43 else white]*9+[red if .75<d<5.24 else carbon if .109<d<=.75 else white]+[white]*(len(U)-11)
            else:
                U=[0,.22,.46,.60,.69,.74,.78,.825,.86,.89,.92,.945,.966,.98,.989,.998,1]
                row=[top(d,u*s) for u in U]
                C=[grey if d<4.64 else trim]*(len(U)-1)
                if d<4.64:C[-6:]=[smoke]*6
            # The side belt climbs from the snow shield to the cab windows.
            e=h-r;rad=min((e-b)*.37,.19 if not fr else .14)
            if not fr:
                Y=lerp(b+rad,e,.018+.972*curve(.53,5.33,d))
                row.extend([along(s,d,Y),along(s,d,b+rad)])
                C.extend([smoke,'767d82'])
            else:
                row.append(along(s,d,b+rad));C.append(white)
            for t in seq(.23,pi/2,5):
                row.append((-d,b+rad*(1-sin(t)),s*(w-rad*(1-cos(t)))))
                C.append(white if fr else (smoke if d<1.6 else alloy))
            row.append((-d,b,0));C.append(white if fr and d<1.6 else iron)
            if last:
                for j,col in enumerate(C):
                    q=(last[j],last[j+1],row[j+1],row[j])
                    face(col,*(q if s>0 else reversed(q)),soft=True)
            else:face(white if fr else grey,*row)
            last=row
        face(gun,*last)
    # Plough, front skirt and recessed mechanical fittings
    for s in [-1,1]:
        rows=[]
        for d,Y,W in ([(.41,.627,0),(.464,.633,.407),(.65,.646,.758),(1.1,.71,1.047),(1.64,.8,1.217),(2.7,.87,1.314),(3.35,.93,1.32)] if fr else [(.39,.86,0),(.56,.85,.58),(.89,.81,1.024),(1.65,.95,1.29),(2.63,1.14,1.418),(3.15,1.15,1.443)]):
            rows.append([(-d+.109,.151,s*W),(-d+.09,.23,s*W),(-d,Y-.051,s*W),(-d-.02,Y,s*W)])
        for k,col in enumerate([gun if fr else steel,gun if fr else silver,iron]):
            grid(col,[r[k:k+2] for r in rows])
        if fr:
            for y in [.218,.425]:
                strip(iron,[(x+.084,y,z) for x,h,z in [r[3] for r in rows]],.009)
            for x,h,z in (r[2] for r in rows[2:]):
                for y in [.295,.374]:bar(iron,(x,y,z),(x+.012,y,z+.016*s),.016,6)
            # Rounded cover joint runs around to the underside.
            strip(iron,[along(s,.71,y,.011) for y in seq(.68,1.278,11)],.009)
            strip(iron,[top(.71,s*t,.018) for t in seq(.8,1,16)],.009)
            strip(gun,[(.008,y,0) for y in seq(.603,1.121,8)],.009)
            box(black,.007,.75,0,.023,.059,.207)
            bar(gun,(.036,.742,s*.075),(.036,.609,s*.12),.009)
        else:
            strip(iron,[(x+.023,.23,z) for x,h,z in [r[1] for r in rows]],.012)
            # Lower emergency coupling panel and latches.
            for x in [.269,.468]:bar(iron,(-.087,.86,s*x),(-.114,.811,s*x),.021)
            strip(black,[(.008,1.032,s*.402),(-.00,.993,s*.49),(-.144,.812,s*.466)],.01)
            strip(black,[(.008,1.033,0),(.008,1.033,s*.403)],.01)
        for d in [1.71,2.03,2.35,2.67]:
            bar(gun,along(s,d,shape(d)[1]+.186),along(s,d,shape(d)[1]+.186,.026),.019,7)
    box(iron,-2.36,.41,0,1.4,.51,2.35)
def badge(P,side=0):
    # SNCF cartouche on the central hood.
    q=[(-.28,-.091),(.212,-.091),(.274,.093),(.199,.104),(.03,.11),(-.145,.096),(-.28,.071)]
    face(berry,*[P(x,y) for x,y in q])
    def p(x,y):
        a,b,c=P(x,y);return (a,b,c+.006*side) if side else (a,b+.008,c)
    text(white,'SNCF',p,-.014,.0,.43,.105,.29)
def windshield():
    # Project all the front trim onto the curved surface rather than a flat board.
    def patch(c,lo,hi,x0,x1,H,r=0,steps=9,taper=0):
        rows=[]
        for v in seq(0,1,steps):
            d=lerp(lo,hi,v)
            t=max(0,r-min(d-lo,hi-d))
            cut=r-sqrt(max(0,r*r-t*t))+taper*v
            rows.append([top(d,-x,H) for x in seq(x0+cut,x1-cut,10)])
        grid(c,rows)
    def line(c,p,H=.017,w=.007):
        strip(c,[top(d,-x,H) for x,d in p],w)
    def lens(u,d,r,main=True):
        scale=1.04 if not fr else 2.03
        for R,H,c in [(1,.028,black),(.90,.033,'616970'),(.78,.039,'333a42'),(.59,.044,(lamp if main else '4a4850')),(.39,.047,('fffbd5' if main else '824942'))]:
            p=[top(d+scale*sin(t)*R*r,-u-R*r*cos(t)*(.84 if not fr else .94),H) for t in seq(0,2*pi,16)[:-1]]
            center=top(d,-u,H)
            for a,b in ring(p):face(c,center,a,b,soft=True)
    if not fr:
        for s in [-1,1]:
            for c,k,height in [(rubber,.0,.009),(alloy,.009,.014),(black,.018,.02),(glass,.034,.027)]:
                patch(c,1.723+k,2.432-k,.455*s-.392+k,.455*s+.392-k,height,.107,16)
            for c,k,H in [(rubber,0,.012),(gun,.008,.016)]:
                patch(c,1.386+k,1.698-k,.352*s-.245+k,.352*s+.245-k,H,.022,6)
                patch(c,.461+k,.853-k,.762*s-.233+k,.762*s+.233-k,H,.018,8)
            lens(s*.713,.664,.116);lens(s*.874,.66,.048,False)
            lens(s*.235,1.535,.092);lens(s*.377,1.539,.044,False)
            patch(black,.507,.791,s*.358-.11,s*.358+.11,.017,.007,4)
            for d in seq(.525,.778,8):line('717478',[(s*.358-.107,d),(s*.358+.107,d)],.021,.006)
            line(rubber,[(s*.54,1.50),(s*.258,2.019)],.065,.017)
            line(black,[(s*.482,1.507),(s*.212,2.012)],.069,.012)
            line(black,[(s*.19,2.25),(s*.243,2.0),(s*.31,1.773)],.082,.021)
            line(black,[(s*.54,1.48),(s*.454,1.53)],.066,.034)
            for d in [.449,.863]:
                line(iron,[(s*x,d) for x in seq(.585,.865,10)],.011,.005)
        sj(bright,lambda x,y:top(1.117+y,-x,.026),.478)
        text(white,'2008' if group=='X2000' else '2508',lambda x,y:top(.938+y,-x,.023),.717,0,.317,.083,.08)
        for d in [.455,.859]:line(iron,[(x,d) for x in seq(-.59,.59,12)],.009,.007)
    else:
        for c,k,H in [(black,0,.011),(trim,.019,.016),(rubber,.047,.021),(glass,.067,.028)]:
            patch(c,2.99+k,4.426-k,-.665+k,.665-k,H,.104,16,.059)
        patch(iron,2.789,2.948,-.665,.665,.008,.033)
        patch(steel,4.684,5.021,-.243,.243,.012,.054)
        patch(tint,4.709,4.983,-.23,.23,.016,.047)
        for s in [-1,1]:
            patch(black,.847,1.472,.514*s-.28,.514*s+.28,.02,.061)
            patch('57606a',.87,1.451,.514*s-.268,.514*s+.268,.024,.072)
            lens(.387*s,1.16,.104);lens(.638*s,1.154,.093,False)
            for a in [.355,.557]:line(black,[(a*s,2.823),(a*s,2.877)],.023,.014)
        patch(black,.857,1.478,-.217,.217,.024,.015)
        for u in seq(-.202,.202,11):line(trim,[(u,.879),(u,1.443)],.031,.008)
        line(black,[(x,.71) for x in seq(-.84,.84,30)],.012,.013)
        line(black,[(0,d) for d in seq(.0,.71,20)],.014,.009)
        line(black,[(x,2.65) for x in seq(-.687,.687,16)],.016,.009)
        badge(lambda x,y:top(2.051+y*1.93,-x,.032))
        for x in [.269,.319]:line(black,[(x,2.87),(-.463,3.551)],.069,.018)
        line(black,[(-.407,3.08),(-.458,3.57),(-.424,4.113)],.076,.023)

def hatch(s,d,y,W,w,h,col=grey):
    side(iron,s,d,y,W,w,h,.036);side(col,s,d,y,W+.006,w-.029,h-.029,.028)
    side(black,s,d-.38*w,y-.05,W+.012,.066,.136,.013)
def slit(s,d,y,W,w,h):
    side(black,s,d,y,W,w,h,.019)
    for k in seq(y-.48*h,y+.48*h,max(3,int(h/.067))):
        box(trim,-d,k,s*(W+.009),w-.032,.016,.018)
def flutes(s,a,b,y0,y1,W,n):
    # Folded sheets, with real ridges that catch the sun at grazing angles.
    for j in range(n):
        y=lerp(y0,y1,j/n);dy=(y1-y0)/n
        vs=[(y,s*(W+.006)),(y+.19*dy,s*(W+.026)),(y+.91*dy,s*(W+.026)),(y+dy,s*(W+.006))]
        for k,col in enumerate([trim,alloy,bright]):
            y,z=vs[k];Y,Z=vs[k+1]
            face(col,(-a,y,z),(-b,y,z),(-b,Y,Z),(-a,Y,Z))
def installations(L):
    # Bogies, high voltage insulators, cables, ventilation and collector arms.
    A,B=(4.73,L-3.78) if fr else (4.39,L-3.09)
    bogie(A,3.0 if fr else 2.71);bogie(B,3.0 if fr else 2.71)
    skirt(A+1.93,B-1.93,W-.021)
    box(iron,-L*.5-1.7,1.016,0,L-3.92,.261,2.52)
    y=4.083 if fr else 3.987
    box(gun,-L+3.99,y,0,7.23,.091,1.96)
    for j in range(3):
        x=-L+.72+j*.47
        for z in [-.42,.42]:
            bar(iron,(x,y,z),(x,y+.31,z),.083)
            for k in range(4):bar('644434',(x,y+.063*k,z),(x,y+.063*k+.031,z),.126,10)
    pan(L-3.68,y+.018,True)
    if fr:pan(L-7.18,y-.015,False)
    for s in [-1,1]:
        bar(black,(-L+1.66,y+.305,.42*s),(-L+3.495,y+.305,.35*s),.026)
        for j in range(3):
            x=-7.65-1.193*j
            box(iron,x,y-.016,s*.51,1.11,.106,.881)
            bar(trim,(x,y+.03,s*.51),(x,y+.05,s*.51),.402,22)
            bar(gun,(x,y+.051,s*.51),(x,y+.066,s*.51),.374,22)
            for k in range(-4,5):box(alloy,x+k*.078,y+.073,s*.51,.013,.012,.343+(.369*(1-abs(k)/5)))
        if not fr:
            for d in [5,15]:
                box(gun,-d,3.997,s*.84,.24,.048,.12)
                bar(iron,(-d,4,s*.84),(-d,4.158,s*.84),.024)
def cab(s):
    if fr:
        # Rounded trapezoid on the flanks, surrounded by a thin metal lip.
        for c,h,w,lift in [(steel,.88,.959,.007),(black,.817,.912,.014),(glass,.714,.833,.02)]:
            p=[]
            for x,y in rect(w,h,.115):
                d=5.163-x+y*.541
                p.append(along(s,d,2.915+y+.18*x,lift))
            face(c,*p)
        inoui(flat(s,4.277,1.977,W+.022),1.321)
        text(iron,'4704',lambda x,y:along(s,1.676-x*s,1.126+y,.022),0,0,.555,.183)
        text(iron,'TGV 31007',lambda x,y:along(s,1.676-x*s,.931+y,.019),0,0,.633,.067)
        for d in [1.035,2.197,2.914,5.944]:
            b=shape(d)[1]
            strip(gun,[along(s,d,y,.006) for y in seq(b+.175,shape(d)[0]-shape(d)[3],4)],.007)
        for d in [2.4,2.711]:
            line=[along(s,d,y,.007) for y in [1.071,1.424]]
            strip(steel,line,.009)
        for y in [1.071,1.424]:strip(steel,[along(s,d,y,.009) for d in [2.4,2.711]],.009)
        for d in [2.05,2.24,2.78,5.72]:bar(iron,along(s,d,1.34,.005),along(s,d,1.34,.021),.036)
    else:
        for c,k,z in [(grey,0,.008),(black,.045,.02),(glass,.08,.026)]:
            side(c,s,3.505,2.924,W+z,.92-k*2,.812-k*2,.105,-.121)
        for y in [2.79,3.1]:
            bar(iron,(-3.048,y,s*W),(-3.215,y,s*1.814),.031)
        side(iron,s,3.305,2.924,1.832,.41,.49,.044,-.19)
        side(steel,s,3.305,2.924,1.838,.361,.443,.045,-.19)
        side(gun,s,3.305,2.924,1.846,.34,.421,.04,-.19)
    d=6.639 if fr else 5.225
    side(iron,s,d,2.217,W+.01,.89,2.312,.041)
    side(white if fr else '737b81',s,d,2.217,W+.021,.852,2.253,.034)
    if not fr:side('606a70',s,d,2.91,W+.023,.828,.868,.044)
    for t in [-.471,.471]:
        bar(steel,(-d+t,1.35,s*(W+.071)),(-d+t,3.146,s*(W+.071)),.024)
        for y in [1.35,3.146]:bar(iron,(-d+t,y,s*W),(-d+t,y,s*(W+.082)),.027)
    side(black,s,d-.305,2.17,W+.025,.113,.163,.02)
    box(silver,-d+.232,2.195,s*(W+.06),.256,.039,.037)
    for y in [.523,.773,1.005]:
        box(gun,-d,y,s*(W-.11),.73,.091,.28)
        box(silver,-d,y+.024,s*(W+.038),.704,.048,.032)
    if not fr:
        text(white,'Bra Miljöval',flat(s,4.33,1.43,W+.017),0,0,.455,.069)
        p=flat(s,4.337,1.691,W+.013)
        for r,c in [(.203,white),(.188,grey)]:face(c,*[(-4.337+r*cos(t),1.691+r*sin(t),s*(W+(.014 if c==white else .017))) for t in seq(0,2*pi,24)[:-1]])
        sj(white,flat(s,4.337,1.713,W+.022),.342,False)
exec(Path('detailing.py').read_text(encoding='utf-8'))
exec(Path('finishings.py').read_text(encoding='utf-8'))
def power():
    L=22.15 if fr else 17.397
    start('TGV' if fr else 'X2000')
    installations(L);shell(L);windshield();gang(L,W,3.95)
    for s in [-1,1]:
        cab(s);traction(s,W,L)
        if fr:
            for j in range(10):
                # Stepped groups of black intake louvres.
                d=7.685+j*1.013
                for k in range(11):
                    u=1-.237*((k+.5)/11)**1.85
                    v=1-.237*((k+1)/11)**1.85
                    A,B=d-.477,d+.477
                    face(black,top(A,s*u,.009),top(B,s*u,.009),top(B,s*v,.015),top(A,s*v,.015))
                    face(gun,top(A,s*v,.015),top(B,s*v,.015),top(B,s*v,.03),top(A,s*v,.03))
            side(iron,s,14.55,2.176,W+.006,14.75,1.397,.025)
            for i in range(120):
                d=7.23+i*.12
                box('44474a',-d,2.18,s*(W+.009),.045,1.297,.012)
            box(steel,-14.53,2.94,s*(W+.01),14.74,.116,.016)
            box(red,-20.264,2.911,s*(W+.034),3.29,.103,.015)
            hatch(s,18.963,3.126,W+.032,1.31,.32,silver)
            text(iron,'93 87 0 31007-6 F-SNCF',flat(s,8.94,1.224,W+.017),0,0,1.497,.082)
        else:
            side('858f93',s,11.459,2.296,W+.004,10.96,2.58)
            flutes(s,6.014,16.894,1.275,3.39,W,24)
            sj('444a50',flat(s,11.38,2.326,W+.035),2.998,False)
            for j in range(7):
                d=7.13+j*1.355
                for k in range(7):
                    y=.994-k*.019
                    face(iron if 2<=j<=4 else trim,top(d-.637,s*y,.009),top(d+.637,s*y,.009),top(d+.637,s*(y-.016),.011),top(d-.637,s*(y-.016),.011))
            text(white,'S-SJ 93 74 300 2008-0',flat(s,6.96,1.153,W+.032),0,0,1.641,.107)
        box(trim,-L+.259,2.156,s*(W+.014),.113,2.249,.033)
    finish((0,8 if fr else 0,0))
def windows(s,X,y,W,w,h):
    glazing=coachglass if w>=.48 and h>=.52 and not group.endswith('Door') else glass
    for c,m,l in [(gun,0,.012),(black,.045,.017),(glazing,.081,.021)]:
        side(c,s,X,y,W+l,w-m,h-m,.147-m*.5)
def doorwell(s,x,w,W):
    y=1.914 if fr else 2.135
    side(steel if fr else rubber,s,x,y,W+.038,w+.102,2.120 if fr else 2.298,.096)
    side('11171c',s,x,y,W+.041,w-.018,2.025 if fr else 2.206,.06)
    vestibule(s,x,W+.043,w,.902 if fr else 1.058,2.01 if fr else 2.179)
    for t in [-1,1]:
        bar(bright,(-x+.44*w*t,1.26,s*(W+.046)),(-x+.44*w*t,2.67,s*(W+.046)),.007,6)
    box(alloy,-x,.863 if fr else 1.02,s*(W+.062),w,.056,.088)
    box(amber,-x,.89 if fr else 1.05,s*(W+.063),w,.016,.082)
def leaf():
    start('TGVDoor' if fr else 'SJDoor')
    w=1.15 if fr else 1.072
    z=W+.055
    y=1.924 if fr else 2.155
    pane(black,0,y,z,w+.023,2.112 if fr else 2.22,.082)
    pane(berry if fr else grey,0,y,z+.008,w,2.082 if fr else 2.197,.076)
    windows(1,0,1.914 if fr else 2.682,z+.01,.434 if fr else .59,.882 if fr else .697)
    pane(steel,-.426,1.818,z+.022,.134,.244,.017)
    bar(black,(-.424,1.84,z+.024),(-.424,1.84,z+.03),.048,10)
    bar(green,(-.424,1.84,z+.032),(-.424,1.84,z+.037),.031,10)
    if not fr:
        pane(green,.165,1.805,z+.024,.731,.603,.221)
        box(green,.443,1.805,z+.025,.186,.601,.004)
        text(white,'1-36',flat(1,-.218,1.81,z+.033),0,0,.382,.123)
        text(white,'SJ',flat(1,0,2.945,z+.042),0,0,.141,.082)
    doorTrim(z+.025,w,.884 if fr else 1.058)
    finish((-(22.15+3.46) if fr else -(17.397+1.113),8 if fr else 0,0))
def tube(L,lo,H):
    def row(d):
        p=[]
        for s in [-1,1]:
            a=[(-d,lo+.101,s*W),(-d,H-.651,s*W)]
            a.extend([(-d,H-.651+.553*sin(t),s*(W-.501+.501*cos(t))) for t in seq(.14,pi/2,9)])
            a.append((-d,H-.022,s*.37))
            p+=a if s<0 else a[::-1]
        return p
    a,b=row(.164),row(L-.164)
    for k in range(len(a)):
        c=(silver if not fr else 'e6e5e1') if 0<k<len(a) else steel
        face(c,a[k-1],a[k],b[k],b[k-1],soft=k not in [0,1,len(a)-1])
    face(iron,*a);face(iron,*b)
    box(iron,-L/2,lo,0,L-.32,.243,W*1.97)
    if group!='DuplexCentre':gang(L,W,H)
def coach(L,kind):
    start(kind)
    endcar=kind=='DuplexEnd';driving=kind=='CabCoach';barcar=kind=='Bistro'
    if fr:
        tube(L,.506,4.319)
        if endcar:bogie(2.84,2.88)
        if kind!='DuplexCentre':bogie(L,2.85)
        skirt(4.29 if endcar else 1.63,L-1.68,W-.031)
        for s in [-1,1]:
            side(carbon,s,L*.5,1.761,W+.004,L-.415,2.016,.031)
            side(red,s,L*.5,2.825,W+.011,L-.415,.125,.012)
            side(trim,s,L*.5,.695,W+.014,L-.429,.187,.014)
            n=9 if endcar else 8
            for k in range(n):
                x=5.69+(L-6.96)*k/(n-1)
                windows(s,x,1.684,W,1.369,.811)
                windows(s,x,3.301,W,1.342,.585)
            windows(s,1.692,3.301,W,1.014,.585)
            slit(s,1.01,1.489,W+.019,1.052,.77)
            inoui(flat(s,1.722,2.427,W+.031),1.108,True)
            doorwell(s,3.46,1.15,W)
            text(white,'2',flat(s,4.593,1.817,W+.03),0,0,.355,.536)
            badge(lambda x,y:flat(s,4.615,1.303,W+.031)(x*.64,y*.64),s)
            side(black,s,4.591,2.466,W+.032,.674,.332,.038)
            side('344662',s,4.591,2.466,W+.036,.633,.287,.032)
            text(white,'Nantes',flat(s,4.591,2.467,W+.041),0,0,.49,.109)
            for x in [2.683]:side(silver,s,x,1.773,W+.038,.102,.164,.015)
            side(trim,s,1.896,1.512,W+.016,.473,.492,.069)
            side(carbon,s,1.896,1.512,W+.02,.448,.464,.065)
            text(iron,'SNCF   TGV 2N2   4704',flat(s,L-2.03,1.071,W+.025),0,0,1.16,.058)
            for x in [.381,L-.381]:box(gun,-x,2.23,s*(W+.011),.086,2.816,.034)
        box(trim,-L/2,4.255,0,L-.87,.19,1.151)
    else:
        if driving:
            shell(L);windshield();bogie(4.39)
        else:
            tube(L,1.005,3.995);bogie(2.606)
        bogie(L-2.606);skirt(6.32 if driving else 4.525,L-4.527,W-.026)
        for s in [-1,1]:
            a=5.78 if driving else 1.728
            b=L-1.73
            side('adb6be',s,(a+b)*.5,2.301,W+.003,b-a,2.352)
            flutes(s,a,b,1.264,2.181,W,11)
            flutes(s,a,b,3.071,3.475,W,5)
            if driving:
                cab(s)
                side(iron,s,5.442,2.21,W+.021,.023,2.278)
            else:doorwell(s,1.113,1.072,W)
            doorwell(s,L-1.113,1.072,W)
            sj('253544',flat(s,a+.598,2.603,W+.041),.75)
            for j,x in enumerate(seq(a+2.03,b-1.15,7 if driving else 10)):
                if not barcar or j not in [4,5,6]:windows(s,x,2.613,W,1.486,.8)
            if barcar:
                side(green,s,L/2,2.605,W+.021,4.902,.818)
                text(white,'Bistro',flat(s,L*.5,2.61,W+.033),0,0,2.062,.484)
            box(iron,-(a+b)/2,1.135,s*W,b-a,.221,.039)
            text(white,'S-SJ   93 74 302  2723-4    UB2',flat(s,a+2.038,1.149,W+.029),0,0,2.846,.113)
            for x in [a+.799,b-.799]:side(amber,s,x,3.462,W+.032,.1,.152,.036)
        for d in [8,L-5]:
            box(gun,-d,3.977,0,2.3,.118,1.527)
            for k in range(11):box(steel,-d+.18*k-.9,4.044,0,.061,.022,1.475)
    finish((-22.15-(21.845 if not endcar else 0) if fr else -17.397-{'Coach':0,'Bistro':24.95,'CabCoach':49.9}[kind],8 if fr else 0,0))
for fr in (False,True):
    W=1.448 if fr else 1.525
    power();leaf()
    if not fr:
        coach(24.95,'Coach');coach(24.95,'Bistro');coach(22.447,'CabCoach')
    else:
        coach(21.845,'DuplexEnd');coach(18.7,'Duplex');coach(18.7,'DuplexCentre')
exec(Path('fleet.py').read_text(encoding='utf-8'))
exec(Path('cityfleet.py').read_text(encoding='utf-8'))
# Linked instances so editing the master coach updates all copies.
seen=set()
def place(name,distance,reverse):
    src=bpy.data.objects[name]
    if name not in seen:
        obj=src
        bpy.context.scene.collection.objects.unlink(src)
        seen.add(name)
    else:
        obj=src.copy()
    collection.objects.link(obj)
    obj.location=(-distance,track,0)
    obj.rotation_euler[2]=pi if reverse else 0
for country,track in [('SJ X 2000',0),('TGV inOui',8)]:
    collection=bpy.data.collections.new(country)
    bpy.context.scene.collection.children.link(collection)
    d=0
    def add_car(name,length,reverse=False,entrances=()):
        global d
        place(name,d+(length if reverse else 0),reverse)
        for pos in entrances:
            for flip in [False,True]:
                place('TGVDoor' if track else 'SJDoor',d+(length-pos if reverse else pos),flip)
        d+=length
    if not track:
        add_car('X2000',17.397)
        for k in range(5):add_car('Bistro' if k==2 else 'Coach',24.95,False,[1.113,23.837])
        add_car('CabCoach',22.447,True,[21.334])
    else:
        add_car('TGV',22.15)
        add_car('DuplexEnd',21.845,False,[3.46])
        for k in range(6):add_car('DuplexCentre' if k==3 else 'Duplex',18.7,k>=3,[3.46])
        add_car('DuplexEnd',21.845,True,[3.46])
        add_car('TGV',22.15,True)
for j,(kind,w,length,intermediate,n) in enumerate(fleet):
    track=16+8*j
    collection=bpy.data.collections.new(['Shinkansen N700S','Frecciarossa 1000','Mälartåg ER1'][j])
    bpy.context.scene.collection.children.link(collection)
    d=0
    for i in range(n+2):
        head=i in (0,n+1)
        reverse=i>(n+1)*.5
        length0=length if head else intermediate
        place(kind if head else kind+'Car',d+(length0 if reverse else 0),reverse)
        for pos in access(kind,head):
            for flip in [False,True]:place(kind+'Door',d+(length0-pos if reverse else pos),flip)
        d+=length0
for j,(kind,w,l,m,n,h,c) in enumerate(newFleet):
    collection=bpy.data.collections.new(['Blue Line C30','Arlanda Express','Sentosa Express','Durango steam'][j])
    bpy.context.scene.collection.children.link(collection)
    track=40+j*8;d=0
    for i in range(n+(1 if kind=='Steam' else 2)):
        rear=i==n+1;head=i==0 or rear;length0=l if head else m
        place(kind if head else kind+'Car',d+(length0 if rear else 0),rear)
        for u in (h if head else c):
            for flip in (False,True):place(kind+'Door',d+(length0-u if rear else u),flip)
        d+=length0
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            view=area.spaces.active
            view.shading.color_type='MATERIAL';view.shading.show_cavity=True
            view.overlay.show_overlays=False
            view.region_3d.view_distance=51
            view.region_3d.view_perspective='PERSP'
            view.region_3d.view_location=(-7,15.92,1.99)
            view.region_3d.view_rotation=Vector((-1.35,.67,-.51)).to_track_quat('-Z','Y')
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Little Rails.blend'),compress=True)
exec(Path('export_edits.py').read_text(encoding='utf-8'))

