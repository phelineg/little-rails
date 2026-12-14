"""Fittings on the actual curved panels of each cab. All distances in metres."""
def roofFan(d,y,z,r):
    for h,c,k in [(0,trim,1),(.029,black,.895),(.049,steel,.23)]:
        bar(c,(-d,y+h,z),(-d,y+h+.021,z),r*k,20)
    for i in range(-4,5):
        h=r*(.875**2-(.183*i)**2)**.5
        box(alloy,-d+i*r*.183,y+.081,z,.016,.017,2*h)
    for q in (-.38,.38):box(trim,-d,y+.09,z+r*q,1.58*r,.024,.021)

def travelPlate(s,W,d,y,n,col='243247'):
    side(col,s,d,y,W,.29,.298,.05)
    text(white,n,flat(s,d,y,W+.006),0,0,.118,.181)
    for x in [-.114,.114]:fastener(s,d+x,y+.116,W+.009,.009)

def cabContour():
    # Keep the seam and wiper runs in contact with the compound-curved screen.
    def line(c,pts,k=.047,w=.009):
        strip(c,[loftRoof(d,u,k) for d,u in pts],w)
    def mark(c,d,u,r,t,k):
        p=[loftRoof(d+r*sin(a),u+t*cos(a),k) for a in seq(0,2*pi,16)[:-1]]
        for a,b in ring(p):face(c,loftRoof(d,u,k),a,b,soft=True)
    for s in [-1,1]:
        if japan:
            # Three-part wraparound windscreen, side inspection covers and lamp bezels.
            line('333c4b',[(d,s*(.36+.044*curve(5.8,7.44,d))) for d in seq(5.86,7.84,8)],.049,.021)
            line(black,[(d,s*u) for d,u in [(6.016,.303),(6.247,.273),(6.91,.222)]],.066,.022)
            line(rubber,[(d,s*(.149+.12*curve(6.11,7.38,d))) for d in seq(6.12,7.393,8)],.087,.015)
            mark(iron,6.081,s*.302,.075,.037,.074)
            line('8492a2',[(d,s*.574) for d in seq(2.455,5.73,12)],.009,.006)
            line(trim,[(d,s*.906) for d in seq(.863,2.52,10)],.009,.008)
            for u in [.677,.779]:
                mark('fff5c9',1.905,s*u,.143,.031,.072)
            for a,b in [(2.041,3.189),(5.273,6.194),(6.441,7.495),(9.782,10.43)]:
                w=shape2(a)[2]
                for h in [1.124,1.375]:
                    strip('8593a1',[(-x,h,s*(shape2(x)[2]+.006)) for x in seq(a,b,6)],.006)
                for d in [a,b]:
                    strip('8593a1',[(-d,h,s*(shape2(d)[2]+.006)) for h in [1.124,1.375]],.006)
                side(steel,s,(a+b)*.5,1.309,w+.016,.121,.037,.007)
            # Fine hatch division across the split nose fairing.
            line(trim,[(d,0) for d in seq(.06,.791,9)],.012,.006)
            for d in [2.57,2.958]:
                mark(trim,d,s*.808,.067,.028,.017)
                mark(silver,d,s*.808,.042,.016,.023)
        else:
            # Slender LED eyebrows follow the headlamp housings.
            line('fff2c2',[(d,s*(.657+.049*curve(1.13,1.65,d))) for d in seq(1.139,1.833,8)],.062,.019)
            line('7d1422',[(d,s*.533) for d in seq(.861,2.606,11)],.011,.008)
            line('811423',[(d,s*.64) for d in seq(2.533,5.242,10)],.023,.008)
            line('49545f',[(d,s*(.413+.078*curve(3,4.8,d))) for d in seq(3.022,4.847,10)],.052,.014)
            for d in [3.237,4.607]:
                mark('505765',d,s*.552,.053,.035,.037)
            # Two dark service recesses either side of the coupler split.
            for c,k,a,b in [('8d1722',.036,.197,.531),('3e3037',.048,.251,.457)]:
                grid(c,[[loftRoof(d,s*(.26+u*.44),k) for u in seq(0,1,7)] for d in seq(a,b,5)])
            for j in range(3):
                line('6d7178',[(.296+j*.052,s*u) for u in seq(.283,.662,7)],.056,.009)
            # Reflective silver shoulder into the dark cab window band.
            grid('e5e6e5',[[(-d,1.678+(d-2.27)*.036+j*.077,s*(shape2(d)[2]+.019)) for j in [0,1]] for d in seq(2.27,7.46,24)])
            for d in [2.73,3.72,4.72]:
                side(gun,s,d,1.127,shape2(d)[2]+.014,.18,.083,.013)
                fastener(s,d,1.127,shape2(d)[2]+.021,.025,silver)
    if not japan:
        line(black,[(2.816,.19),(3.16,-.121),(3.735,-.26)],.074,.023)
        line(black,[(d,-.274) for d in seq(3.157,4.551,8)],.092,.018)
        # Tricolore emblem on the curved red bonnet.
        for c,i in [('00765b',0),(white,1),('ed3841',2)]:
            grid(c,[[loftRoof(1.11+.088*i+t,-u+.121*t,.067) for u in seq(-.156,.156,9)] for t in (0,.081)])
        text(white,'FS',lambda x,y:loftRoof(1.519+y,-x,.061),0,0,.237,.187,.18)

def doubleDeckFront(p):
    def trace(c,pts,w=.013):strip(c,[p(y,u,.066) for y,u in pts],w)
    for s in [-1,1]:
        trace('0a367d',[(y,.945*s) for y in seq(1.52,4.07,8)])
        trace('6f9eed',[(y,.705*s) for y in seq(2.125,4.36,8)],.017)
        trace(iron,[(2.142,.24*s),(2.342,.49*s),(2.52,.51*s)],.03)
        trace(black,[(y,.53*s) for y in seq(2.371,3.571,6)],.018)
        for t in [1,2,3,4]:
            u=s*(.366+t*.047)
            trace('fff2c0',[(1.628,u),(1.752,u)],.012)
        for y in [.67,.723,1.378]:
            trace('707e8c',[(y,u*s) for u in seq(.45,.924,7)],.013)
        for d in [1.576,2.36]:
            side('173e8f',s,d,1.962,1.499,.414,.575,.041)
            side('2761ce',s,d,1.962,1.508,.383,.548,.036)
            fastener(s,d,2.136,1.517,.026,black)
        # Cab side glazing and raised white band sweeping up to the upper deck.
        for c,w,h,k in [(black,.846,1.299,.021),(glass,.722,1.179,.033)]:
            side(c,s,2.234,2.997,1.49+k,w,h,.121,-s*.174)
        for c,h in [('eaf1fa',.439),('b1c6dc',.05)]:
            grid(c,[[(-d,1.479+.518*curve(4.44,6.02,d)+j*h,1.508*s) for j in [0,1]] for d in seq(4.313,6.26,12)])
        for k in range(6):box(iron,-2.16,.85+k*.069,s*1.471,1.155,.032,.029)
    trace('222b3c',[(2.062,u) for u in seq(-.687,.687,15)],.022)

def serviceDetails(name,L,W,head):
    if head and name!='N700S':
        height=4.78 if name=='ER1' else 4.088
        for d in [10.26,11.38]:
            box(alloy,-d,height,0,1.091,.119,1.97)
            for s in [-1,1]:roofFan(d,height+.075,s*.459,.364)
    if name=='N700S' and not head:
        # Low roof shields and articulated collector in the well.
        pan(L-5.01,3.624,True)
    for s in [-1,1]:
        doorD=access(name,head)[0]
        if name=='N700S' and head:
            side(ice,s,11.39,1.277,W+.012,.895,.353,.045)
            text(cobalt,'N700',flat(s,11.413,1.291,W+.024),0,0,.654,.122,.29)
            text('be8726','S',flat(s,11.194,1.294,W+.032),0,0,.193,.18,.36)
            side(trim,s,12.524,2.166,W+.019,.807,1.926,.068)
            side(ice,s,12.524,2.166,W+.024,.779,1.901,.06)
            windows(s,12.522,2.644,W+.03,.379,.728)
            side(iron,s,12.829,2.157,W+.061,.067,.158,.016)
            for k in range(4):side(trim,s,12.541,1.037-.141*k,W+.007,.542,.046,.006)
        for d in access(name,head):
            if name=='N700S':
                travelPlate(s,W+.056,d-.673,2.895,'1' if head else '2',cobalt)
            elif name=='ETR1000':
                travelPlate(s,W+.055,d-.749,2.845,'1' if head else '2',black)
            for q in [-1,1]:
                fastener(s,d+q*(.842 if name=='ER1' else .58),1.861,W+.058,.045,'29a25b')
                fastener(s,d+q*(.842 if name=='ER1' else .58),1.861,W+.062,.024,white)
        if name=='ETR1000' and head:
            side(charcoal,s,6.036,1.239,W+.029,1.046,.229,.035)
            text(white,'ETR 1000',flat(s,6.036,1.239,W+.038),0,0,.881,.123,.144)
        if name=='ER1' and head:
            text(white,'ER1 024',flat(s,2.91,2.172,W+.039),0,0,.501,.104)

def cityFront(kind,W,nose,plate):
    metro=kind=='C30';airport=kind=='X3'
    def line(c,pts,r=.012,k=.138):strip(c,[nose(u,h,k) for u,h in pts],r)
    if metro:
        # Three concentric arcs and the bright U, with the wiper pivot at the foot of the screen.
        for r in [.124,.148,.175]:
            line('bcecff',[(r*cos(a),1.375+r*sin(a)) for a in seq(1.04*pi,1.96*pi,14)],.008,.111)
        line(black,[(-.668,2.684),(-.555,2.153),(.073,1.454)],.023)
        line(black,[(-.628,2.549),(-.496,1.998),(.033,1.464)],.012)
        line('27343f',[(-.695,2.747),(-.613,1.825)],.019)
        plate(black,1.47,.108,.072,.028,.144,.063)
        line('434952',[(-.633,.883),(.633,.883)],.048,.049)
    else:
        line(black,[(-.717,2.59),(-.542,1.988),(.074,1.655)],.023)
        line(black,[(-.711,2.702),(-.669,1.824)],.021)
        line(trim,[(-.813,1.603),(.815,1.603)],.013)
    for s in [-1,1]:
        if metro:
            for i in range(7):
                for j in [-1,1]:plate('e4faff',1.292+i*.047,.031,.028,.008,.127,s*1.046+j*.026)
            line('8b98a4',[(s*1.131,1.012),(s*1.124,2.871)],.007,.022)
        else:
            for j in range(3):plate('ffefc2',1.246,.061,.092,.019,.136,s*(.719+j*.092))
            if airport:
                line('a3730d',[(s*.962,1.531),(s*1.087,2.224),(s*1.087,3.125)],.009,.046)
                for j in range(5):line('443629',[(s*.261,.887+j*.042),(s*.652,.887+j*.042)],.009,.119)
            else:
                for j in range(6):line('87374a',[(s*.153,.768+j*.05),(s*.666,.768+j*.05)],.013,.111)
        for y in [1.572,2.825]:plate(steel,y,.045,.045,.014,.089,s*(.817 if metro else .941))
    if airport:
        text('1c2332','arlanda express',lambda u,h:nose(-u,h,.076),0,3.441,.927,.103)
    if kind=='Sentosa':
        text(white,'sentosa',lambda u,h:nose(-u,h,.133),0,1.229,.921,.146)

def cityEquipment(kind,W,H,L,head):
    mono=kind=='Sentosa';airport=kind=='X3'
    for s in [-1,1]:
        for d in [L*.32,L*.69]:
            side(charcoal,s,d,H+.073,.828,2.204,.126,.024)
            for i in range(9):box(trim,-d-.947+i*.236,H+.073,s*.837,.026,.097,.012)
        if head:
            d=2.416 if kind=='C30' else 4.019 if airport else 2.714
            box(iron,-d,3.302,s*(W+.008),.973,.038,.076)
            for x in [-.322,.322]:fastener(s,d+x,3.303,W+.053)
            for y in [1.004,1.045,1.086]:box(silver,-d,y,s*(W+.05),.689,.019,.031)
            if airport:
                for j in range(4):box('bd8a19',-2.477,1.065+j*.053,s*(W+.016),.649,.023,.02)
                side(black,s,7.716,3.088,W+.022,1.874,.246,.035)
                text(amber,'Arlanda',flat(s,7.716,3.081,W+.035),0,0,.85,.138)
            elif mono:
                text(iron,'SENTOSA EXPRESS',flat(s,1.831,1.433,W+.027),0,0,1.243,.128)
        if mono:
            for d in [1.92,10.34]:
                for j in range(8):box('752538',-d+j*.109,.404,s*1.316,.064,.207,.033)
    if head:
        for s in [-1,1]:roofFan(L*.32,H+.172,s*.382,.33)

def moreSteam():
    # Clamping dogs and the latch on the smokebox, pilot beam hardware and bell yoke.
    for a in seq(.12,2*pi+.12,12)[:-1]:
        p=lambda r,x:(x,2.52+r*sin(a),r*cos(a))
        bar('747572',p(.71,-1.03),p(.953,-1.077),.031)
        bar('ac9165',p(.84,-1.11),p(.84,-.99),.047)
    for s in [-1,1]:
        for d in [1.91,3.76,4.93,6.94,8.17]:
            bar(steel,(-d,2.879,s*1.108),(-d,3.032,s*.876),.025)
        for j in range(6):bar(steel,(-.636,.974,s*(.416+j*.151)),(-.575,.974,s*(.416+j*.151)),.025,6)
        strip('191e23',[(-.898,1.114,s*.482),(-.523,.763,s*.526),(-.346,.566,s*.657)],.043)
        box(black,-1.332,3.79,s*.326,.626,.283,.048)
        text('ffebb2','482',flat(s,1.332,3.792,.357),0,0,.479,.178)
        for d in seq(8.279,10.343,10):fastener(s,d,1.525,1.371,.017,'ccae77')
        for d in [5.146,5.736]:bar(brassTone,(-d,3.632,s*.077),(-d,4.089,s*.077),.031)
        box(iron,-5.444,4.092,0,.741,.066,.235)
brassTone='bf9659'

