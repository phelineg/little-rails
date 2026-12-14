"""Geometry for the N700S, Frecciarossa 1000 and ER1. Uses trains.py mesh helpers."""
ice='e9eff4';cobalt='204997';azure='2b64d9';scarlet='e91d30';verm='cd1625'
charcoal='242732';cool='98a4b0';deep='172332';golden='e8b254'
# Crown, sill, half width, and depth of shoulder.
bullet=[
 (0,1.054,.94,.055,.05),(.04,1.217,.773,.287,.19),(.17,1.37,.58,.608,.31),(.44,1.488,.412,.944,.415),
 (1.14,1.716,.301,1.334,.576),(1.96,1.841,.245,1.51,.691),(3,1.963,.257,1.612,.811),
 (4.38,2.163,.262,1.642,.879),(5.7,2.565,.265,1.664,1.123),(7.41,3.297,.27,1.679,1.566),
 (8.9,3.515,.27,1.68,1.505),(10.7,3.596,.27,1.68,1.233),(12,3.601,.27,1.68,.806)]
arrow=[
 (0,1.342,1.209,.033,.066),(.052,1.535,.944,.374,.207),(.21,1.678,.716,.712,.282),
 (.6,1.86,.534,.994,.411),(1.2,2.112,.487,1.179,.47),(2.12,2.485,.459,1.313,.535),
 (2.74,2.797,.465,1.361,.596),(3.96,3.42,.489,1.405,.68),(4.89,3.873,.502,1.44,.821),
 (5.75,4.001,.512,1.462,.851),(7.36,4.012,.523,1.462,.836)]
def loftRoof(d,u,k=0):
    h,b,w,r=shape2(d)
    m=min(1,abs(u))
    if japan:
        # A narrow canopy flows into two broad, low shoulders on the N700S.
        blend=curve(3.2,6.6,d)*(1-curve(8.54,12,d))
        gap=blend*.57*curve(.374,.967,m)
        drop=gap+(r-blend*.54)*(1-sqrt(max(0,1-m**3.25)))
        drop-=.12*curve(.5,1.8,d)*(1-curve(4,6,d))*sin(pi*m)**2*m
    else:drop=r*(1-sqrt(max(0,1-m**3.55)))
    return -d,h-drop+k,u*w
def shape2(d):return sample(bullet if japan else arrow,d)
def surfacePatch(col,a,b,left,right,k,rounding=.05,shrink=0):
    rows=[]
    for t in seq(0,1,16):
        d=lerp(a,b,t)
        r=rounding*(1-sqrt(max(0,1-max(0,1-min(t,1-t)*9)**2)))+t*shrink
        rows.append([loftRoof(d,u,k) for u in seq(left+r,right-r,14)])
    grid(col,rows)
def cabTop():
    def wire(col,pts,w=.011):strip(col,[loftRoof(d,u,.049) for d,u in pts],w)
    def eye(d,u,a,b):
        for j,(scale,c) in enumerate([(1,black),(.91,steel),(.76,tint),(.61,lamp),(.3,'fffbd5')]):
            k=.041+j*.006
            p=[loftRoof(d+scale*a*sin(t),u+scale*b*cos(t),k) for t in seq(0,2*pi,20)[:-1]]
            for x,y in ring(p):face(c,loftRoof(d,u,k),x,y,soft=True)
    if japan:
        surfacePatch(cool,5.68,8.133,-.659,.659,.011,.14,-.066)
        surfacePatch(deep,5.751,8.045,-.641,.641,.017,.127,-.065)
        surfacePatch('133449',5.82,7.75,-.38,.38,.028,.021,.022)
        for t in [1,-1]:
            surfacePatch(glass,5.96,7.894,t*.503-.108,t*.503+.108,.027,.049)
            surfacePatch('627382',1.511,2.35,t*.736-.123,t*.736+.123,.017,.094)
            for u in [.677,.779]:eye(1.924,t*u,.274,.061)
            wire(cool,[(.79,t*u) for u in seq(0,1,14)],.005)
        text('94eaff','J30',lambda x,y:loftRoof(7.325+y,-.26-x,.045),0,0,.111,.156)
    else:
        surfacePatch(charcoal,2.61,5.35,-.647,.647,.012,.14,-.07)
        surfacePatch(rubber,2.922,4.917,-.429,.429,.023,.039,-.086)
        surfacePatch(glass,3.04,4.804,-.409,.409,.032,.031,-.084)
        eye(2.587,0,.269,.126)
        for s in [-1,1]:
            surfacePatch(rubber,1.06,2.151,s*.736-.113,s*.736+.113,.015,.063,-.012)
            surfacePatch(gun,1.132,2.097,s*.736-.089,s*.736+.089,.022,.045,-.012)
            eye(1.832,s*.743,.236,.091)
            for d in [1.208,1.33,1.46]:eye(d,s*.743,.046,.039)
            wire(iron,[(.845,s*u) for u in seq(0,1,19)])
            wire(gun,[(d,0) for d in seq(.01,.845,12)],.007)

        surfacePatch(silver,.532,.806,-.989,.989,.024)
def speedShell(L,cabcar):
    keys=bullet if japan else arrow
    steps=sorted(set([v[0] for v in keys]+seq(.071,keys[-1][0],70)+[L-.179])) if cabcar else [.177,L-.179]
    for s in (-1,1):
        last=None
        for d in steps:
            D=d if cabcar else 14
            h,b,w,r=shape2(D)
            row=[(-d,y,z) for _,y,z in [loftRoof(D,s*u) for u in [0,.16,.28,.39,.48,.56,.63,.695,.765,.832,.892,.932,.967,.988,.998,1]]]
            cols=[ice if japan else scarlet]*(len(row)-1)
            edge=h-r
            def band(y,c):
                row.append((-d,y,s*w));cols.append(c)
            if japan:
                band(min(1.015,edge-.005),ice)
            else:
                band(min(1.474,edge-.005),verm)
            for theta in seq(.18,pi/2,7):
                scale=.213*min(1,w/.64)
                row.append((-d,b+(min(edge-.005,1.015 if japan else 1.474)-b)*(1-sin(theta)),s*(w-scale*(1-cos(theta)))))
                cols.append(steel if japan or theta>.46 or d>.842 else verm)
            row.append((-d,b,0));cols.append(steel if d<3 else iron)
            if last:
                for k,c in enumerate(cols):
                    pts0=[last[k],last[k+1],row[k+1],row[k]]
                    face(c,*(pts0 if s>0 else pts0[::-1]),soft=True)
            else:face(steel if cabcar else iron,*row)
            last=row
        face(iron,*last)
    if cabcar: 
        cabTop();cabContour()
def crest(s,d,y,size,z,color):
    def P(x,h,offset=0):return (-d+s*size*x,y+h*size,s*(z+offset))
    for x,h in [(-.32,0),(.0,.32),(.31,0)]:
        face(color,*[P(x+.153*cos(t),h+.153*sin(t)) for t in seq(0,2*pi,14)[:-1]])
    for a,b in [(0,.32),(.31,0)]:
        bar(color,P(a,b),P(.284,.0),size*.113)
def kissShell(L,cabcar):
    # The upper deck tapers above the lower belt. The screen rakes back into the crown.
    def p(y,u,k=0):
        d,w=sample([(.416,.949,1.12),(.69,.78,1.318),(1.42,.643,1.435),(2.157,.664,1.484),(3.05,.858,1.501),(4.13,1.32,1.474),(4.48,1.644,1.388),(4.64,1.93,1.181),(4.71,2.15,.823)],y)
        return (-d-.437*u*u+k,y,w*u)
    def patch(c,lo,hi,a,b,k):
        grid(c,[[p(y,u,k) for u in seq(a,b,24)] for y in seq(lo,hi,16)])
    ys=[.416,.55,.69,1.1,1.42,1.49,1.6,2.125,2.28,2.67,3,3.48,3.77,4.11,4.28,4.48,4.57,4.64,4.71]
    for a,b in pairs(ys):
        c='e0e5e9' if b<=1.49 else '2b62dc' if b<=4.48 else cool
        if cabcar:patch(c,a,b,-1,1,0)
        for s in [-1,1]:
            def row(y):
                x,h,z=p(y,s)
                w=sample([(.416,1.315),(.69,1.445),(1.42,1.49),(2.28,1.49),(3,1.49),(4.13,1.47),(4.48,1.379),(4.64,1.164),(4.71,.89)],y)[0]
                return ([(x,y,z)] if cabcar else [])+[(X,y,w*s) for X in ([-3.4] if cabcar else [-.143])+[-L+.153]]
            grid(c,[row(a),row(b)])
    a=2.15 if cabcar else .143
    box(trim,-(L+a)/2,4.683,0,L-a-.32,.071,1.761)
    box(iron,-L*.5,.442,0,L-1.9,.11,2.5)
    box(iron,-L+.189,2.5,0,.097,3.93,2.62)
    if not cabcar:
        box(iron,-.164,2.5,0,.07,3.97,2.62);return
    doubleDeckFront(p)
    patch(charcoal,2.059,4.596,-.693,.693,.012)
    patch('384659',2.226,4.083,-.64,.64,.022)
    patch(glass,2.355,3.92,-.604,.604,.03)
    patch('23364b',3.65,3.953,-.581,.581,.042)
    text('ffca55','Kolmården',lambda x,y:p(3.804+y,-x,.061),0,0,.79,.142)
    text(white,'024',lambda x,y:p(2.46+y,-x,.07),.456,0,.151,.093)

    patch('435262',4.131,4.331,-.342,.342,.035)
    for u in [-.037,.037]:patch(lamp,4.167,4.29,u-.033,u+.033,.042)
    for s in [-1,1]:
        patch(black,1.532,1.911,.592*s-.316,.592*s+.316,.009)
        patch(gun,1.581,1.865,.61*s-.278,.61*s+.278,.021)
        patch(lamp,1.608,1.817,.724*s-.063,.724*s+.063,.034)
        patch('ffb045',1.605,1.767,.478*s-.128,.478*s+.128,.031)
        box(gun,-.81,1.021,.885*s,.451,.525,.384)
        for y in seq(.839,1.207,5):box(alloy,-.558,y,.885*s,.091,.044,.407)
    text(white,'Mälartåg',lambda x,y:p(1.646+y,-x,.055),0,0,.461,.127)
    for u,y0 in [(0,1.979),(.059,1.898),(-.059,1.898)]:
        face(white,*[p(y0+.04*sin(t),u+.029*cos(t),.063) for t in seq(0,2*pi,16)[:-1]])
    box(rubber,-.6,1.042,0,.514,.866,1.234)
    box(iron,-.293,1.021,0,.437,.652,.878)
    box(gun,-.016,1.033,0,.172,.39,.933)
    for s in [-1,1]:
        for y in [.074,.494]:
            bar(gun,(-.491,y,0),(-1.011,y,1.332*s),.079)
        for a,b in pairs([.063,.095,.479,.575]):
            quad0=[(-.481,a,0),(-1.004,a,1.327*s),(-1.004,b,1.327*s),(-.481,b,0)]
            face(steel,*quad0)
def sliding(name):
    start(name+'Door')
    z=W+.047
    w=.887 if japan else (1.318 if kiss else .943)
    y=2.052 if not kiss else 1.77
    h=2.122 if not kiss else 2.244
    for m,c,j in [(0,rubber,0),(.041,scarlet if kiss else ice if japan else 'b12b31',.006)]:
        pane(c,0,y,z+j,w-m,h-m,.062)
    if kiss:pane(ice,0,y-.047,z+.012,w-.144,h-.183,.011)
    if japan:
        for H,B in [(1.886,.235),(1.653,.061)]:pane(cobalt,0,H,z+.012,w-.039,B,.001)
    windows(1,0,y+.282,z+.012,.239 if kiss or japan else .576,.722 if not kiss else 1.04)
    pane(iron,w*.358,y-.088,z+.022,.072,.149,.019)
    bar(green,(w*.358,y-.067,z+.024),(w*.358,y-.067,z+.031),.032,8)
    doorTrim(z+.027,w,y-h/2+.033)
    finish()
def vehicle(name,L,head=False):
    start(name if head else name+'Car')
    if kiss:kissShell(L,head)
    else:speedShell(L,head)
    if kiss and head:coupling(.117,1.027)
    gang(L,W,4.52 if kiss else 3.49 if japan else 3.94)
    bogie((5.27 if kiss else 6.62 if japan else 5.73) if head else 2.711,2.52)
    bogie(L-2.724,2.52)
    if not japan and not kiss:skirt(7.23 if head else 4.362,L-4.383,W-.052)
    if not head and not japan:
        pan(L-4.91,4.72 if kiss else 4.016,True)
    if not head and japan:
        for s in [-1,1]:
            box(ice,-L+5,3.717,s*1.08,4.42,.321,.224)
    if kiss or not japan:
        box(steel,-L+5.73,4.702 if kiss else 4.008,0,9,.103,1.804)
    for s in [-1,1]:
        a=12.07 if japan else 7.473
        if not head:a=.186
        if japan:
            for h,b in [(1.886,.235),(1.653,.061)]:
                side(cobalt,s,(a+L-.184)*.5,h,W+.008,L-.184-a,b,.002)
            if head:
                grid(cobalt,[[(-d,lerp(1.82,1.881,curve(8.151,12.42,d))+t*(.03+.252*curve(8.151,11.46,d))+.163*sin(pi*clamp((d-8.151)/4.3)),s*(shape2(d)[2]+.018)) for t in (0,1)] for d in seq(8.151,12.451,26)])
            for x in seq(15.15 if head else 3.07,L-3.1,9 if head else 17):
                windows(s,x,2.511,W,.495,.749)
            text(cobalt,'N700',flat(s,L-2.22,2.577,W+.035),0,0,.92,.193,.33)
            text('bd8836','S',flat(s,L-2.1,2.578,W+.04),0,0,.456,.33,.41)
            for x in seq(12.32 if head else 1,L-1,8):
                box(trim,-x,.738,s*(W-.019),.019,.48,.015)
            windows(s,L-2.233,2.978,W,.873,.15)
        elif kiss:
            front=7.51 if head else 5.193
            end=L-5.311
            side(ice,s,(front+end)*.5,1.649,W+.013,end-front+3.374,2.169)
            for x in [front-1.6,end+1.6]:
                windows(s,x,2.212,W+.007,.913,.772)
            for x in seq(front+1.744,end-1.744,4 if not head else 3):
                windows(s,x,1.611,W+.011,1.498,.738)
            for x in seq(front-1.111,end+1.311,8 if not head else 7):
                windows(s,x,3.315,W,1.238,.694)
            side(black,s,(front+end)/2,2.357,W+.018,.744,.198)
            text('ffca55','Kolmården',flat(s,(front+end)/2,2.357,W+.029),0,0,.527,.095)
            text('c32b3f','Mälartåg',flat(s,L-2.121,1.883,W+.029),0,0,2.297,.484)
            crest(s,L-1.277,2.309,.53,W+.034,'d12b44')
            if head:
                side(cobalt,s,3.696,2.288,W+.017,1.093,2.246,.065)
                windows(s,3.722,2.71,W+.021,.31,.818)
                box(steel,-3.11,1.954,s*1.554,.045,1.42,.046)
                for x in [4.63,5.47,6.31]:
                    slit(s,x,3.862,W+.007,.774,.409)
                text(iron,'STADLER',flat(s,3.715,.943,W+.017),0,0,.665,.118)
            box(scarlet,-L+.266,2.571,s*W,.152,3.75,.026)
        else:
            side(charcoal,s,(a+L-.18)/2,2.467,W+.008,L-.18-a,1.147,.025)
            for x in seq(9.68 if head else 3.426,L-3.381,7 if head else 10):
                windows(s,x,2.49,W+.013,1.291,.78)
            for y,h in [(1.804,.127),(3.079,.062),(1.457,.046)]:
                side(bright,s,(a+L-.18)*.5,y,W+.012,L-.18-a,h,.002)
            if head:
                face('20232b',(-4.633,3.251,s*1.454),(-6.191,3.141,s*1.471),(-6.458,2.31,s*1.473),(-5.586,2.281,s*1.472))
                side(glass,s,5.821,2.779,W+.019,.492,.637,.09,.43)
                for h,k,c in [(1.736,.116,bright),(1.866,.259,charcoal)]:
                    grid(c,[[(-d,h+.07*(d-7.5)+j*k, s*(shape2(d)[2]+.021)) for j in [0,1]] for d in seq(2.391,7.49,26)])
                text(white,'FRECCIAROSSA',flat(s,9.638,1.648,W+.023),0,0,3.361,.193,.23)
                text(white,'1000',flat(s,7.598,1.651,W+.027),0,0,.687,.211,.27)
                for d in [6.69,7.687]:box(gun,-d,2.38,s*(W+.018),.019,2.321,.023)
                side(iron,s,7.186,2.83,W+.021,.491,.661,.062)
            text(white,'TRENITALIA',flat(s,L-3.08,1.649,W+.035),0,0,1.512,.139,.16)
            for j,c in enumerate(['0e8e60',white,verm]):box(c,-L+3.6-j*.522,1.539,s*(W+.028),.516,.044,.023)
            for j in range(5):slit(s,L-4.328-j*1.398,3.309,W+.014,1.344,.328)
        expressTrim(s,W,L,head)
        for x in access(name,head):
            y=1.77 if kiss else 2.052
            side(black,s,x,y,W+.039,1.337 if kiss else .906 if japan else .965,2.252 if kiss else 2.132,.059)
            vestibule(s,x,W+.04,1.293 if kiss else .876 if japan else .925,y-(1.082 if kiss else 1.035),2.16 if kiss else 2.07)
            box(gun,-x,y-1.093,s*(W+.02),1.324 if kiss else .997,.06,.182)
            side(golden,s,x,y-1.054,W+.057,1.319 if kiss else .941,.026,.008)
    serviceDetails(name,L,W,head)
    finish()
def access(name,head):
    if name=='N700S':return [13.857,26.67] if head else [1.328,23.672]
    if name=='ETR1000':return [24.25] if head else [1.721,22.932]
    return [7.51,21.189] if head else [5.193,20.689]
fleet=[('N700S',1.68,28.1,25,6),('ETR1000',1.462,25.9,24.653,6),('ER1',1.49,26.5,26,2)]
for kind,W,length,intermediate,n in fleet:
    japan=kind=='N700S';kiss=kind=='ER1'
    vehicle(kind,length,True);vehicle(kind,intermediate);sliding(kind)

