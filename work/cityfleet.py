"""Additional stock. Coordinates follow trains.py, with the cab at x=0."""
blueSL='1371c9';sunflower='ffd122';coral='e63b49';enamel='f5f7f6';night='111c28'
newFleet=[
 ('C30',1.45,18.3,17.4,2,[4.34,9.94,15.54],[3.1,8.7,14.3]),
 ('X3',1.49,23.5,22,2,[5.6,21.5],[1.98,20.02]),
 ('Sentosa',1.375,13.2,0,0,[4.25,10.64],[]),
 ('Steam',1.41,17.8,15.6,4,[],[1.12,14.48])]
def transit(kind,W,L,doors,head):
    metro=kind=='C30';airport=kind=='X3';mono=kind=='Sentosa'
    skin=sunflower if airport else enamel
    H=3.79 if airport else 3.64
    low=.34 if mono else .62
    start(kind if head else kind+'Car')
    slope0=.079 if metro else .48 if airport else .244
    def nose(u,y,k=.0):
        return (-slope0*(y-.88)-.125*(u/W)**2+k,y,u)
    def plate(c,y,w,h,r,k,off=0):
        face(c,*[nose(off+u,y+v,k) for u,v in rect(w,h,r)])
    def ring0(w,y0,y1,r):return [(u,(y1+y0)/2+v) for u,v in rect(w,y1-y0,r)]
    def shape(d,w,y0,y1,r,angled=False):
        return [nose(u,h,-d) if angled else (-d,h,u) for u,h in ring0(w,y0,y1,r)]
    A=2.92 if airport else 1.56 if mono else .94
    sections=[]
    if head:
        for t in (0,.05,.16,.34,.61,1):
            q=sqrt(1-(1-t)**3)
            sections.append(shape(t*A,W*2-(1-q)*(.77 if airport else .61),low+.24*(1-q),H-.225*(1-q),.32,True))
    else: sections.append(shape(.16,2*W,low,H,.32))
    sections.append(shape(L-.18,2*W,low,H,.32))
    for a,b in pairs(sections):join(skin,a,b,True)
    face(skin,*sections[0]);face(gun,*sections[-1])
    if not head:gang(.13,W,H)
    gang(L-.14,W,H)
    if not mono:
        bogie(2.94 if head else 2.26,2.1);bogie(L-2.52,2.1)
        box(iron,-L*.52,.567,0,L-6.64,.58,2.28)
        for k in range(5):box(gun,-5-k*(L-10)/4,.58,0,(L-6.6)/5-.08,.48,2.49)
    else:
        for s in (-1,1):
            box('b22338',-6.8,.22,s*1.04,L-1.11,.63,.54)
            box(iron,-6.8,.01,s*.78,L-1.45,.53,.2)
    if head:
        # Rounded mask, illuminated U, setback windscreen, destination and bonded wiper.
        w=1.79 if metro else 2.034 if mono else 1.98
        y=2.203 if metro else 2.32
        h=2.344 if metro else 1.866
        plate(rubber,y,w+.092,h+.086,.214,.029)
        plate(night,y,w,h,.188,.041)
        plate('e2f5ff' if metro else iron,y-.126,w-.08,h-.312,.142,.054)
        plate(black,y-.058,w-.184,h-.313,.135,.064)
        plate('1c3345',y+.017,w-.224,h-.54,.115,.071)
        plate(black,y+h*.5-.214,w-.177,.34,.104,.082)
        dest='T-Centralen' if metro else 'Arlanda' if airport else 'Beach Station'
        text('ffbb36',dest,lambda x,y:nose(-x,y,.097),0,y+h*.5-.207,min(w-.36,len(dest)*.097),.135)
        cityFront(kind,W,nose,plate)
        if metro:
            text('b3e8ff','SL',lambda x,y:nose(-x,y,.101),0,1.329,.219,.147)
            text(gun,'2318A1',lambda x,y:nose(-x,y,.08),-.738,.931,.352,.081)
        if not metro:
            plate(coral if mono else night,1.202,2.054,.363,.16,.084)
        for s in (-1,1):
            off=s*(1.042 if metro else .821)
            plate(black,1.443 if metro else 1.226,.141 if metro else .369,.39 if metro else .199,.056,.104,off)
            for k in range(6 if metro else 1):
                plate(lamp,1.316+k*.051 if metro else 1.242,.086 if metro else .253,.024 if metro else .094,.018,.112,off)
        if not mono:
            box(iron,-.496,.595,0,1.018,.244,2.29)
            box(black,.024,.467,0,.371,.244,.572)
            bar(steel,(.145,.471,0),(.273,.471,0),.128)
            for s in (-1,1):bar(gun,(.094,.436,s*.31),(.237,.347,s*.38),.044)
    for s in (-1,1):
        a=(A+slope0*2.7+.05) if head else .18
        mid=(a+L-.18)/2
        span=L-.18-a
        box('505968' if metro else night if airport else coral,-mid,.812 if not mono else .693,s*(W-.044),span,.362 if not mono else .501,.102)
        box(steel,-mid,1.009,s*(W+.008),span,.041,.019)
        if airport or mono:
            side(night,s,mid,2.37,W+.004,span,1.23,.099)
            side(coral if mono else 'f3b004',s,mid,3.126,W+.003,span,.208,.056)
        if head:
            a0=1.224 if metro else 2.89 if airport else 1.85
            for j,c in enumerate([black,glass]):
                side(c,s,a0,2.408,W+.012+j*.006,.944-j*.103,1.426-j*.092,.14,-s*slope0)
            d=2.416 if metro else 4.019 if airport else 2.714
            for j,c in enumerate([gun,skin]):side(c,s,d,2.026,W+.022+j*.007,.886-j*.047,2.276-j*.054,.073)
            windows(s,d,2.385,W+.031,.463,1.011)
            if metro:
                text(blueSL,'SL',flat(s,3.241,2.818,W+.031),0,0,.235,.151)
                for radius in [.183,.208]:
                    strip(blueSL,[(-3.241+radius*cos(t),2.871+radius*sin(t),s*(W+.026)) for t in seq(.59*pi,2.40*pi,20)],.009)
                text(grey,'2379 A2',flat(s,2.297,3.261,W+.008),0,0,.51,.092)
        for left,right in pairs(doors):
            n=2 if metro else 8 if airport else 3
            extent=right-left-2.22
            for j in range(n):
                xx=left+1.11+extent*(j+.5)/n
                windows(s,xx,2.369,W+.012,extent/n-.132,1.018)
                box('405564',-xx,2.803,s*(W+.038),extent/n-.224,.03,.025)
            if metro:
                side(gun,s,(left+right)*.5,3.132,W+.011,1.02,.148,.037)
                text(amber,'11   T-Centralen',flat(s,(left+right)*.5,3.13,W+.018),0,0,.908,.098)
        if metro or mono:
            windows(s,L-1.065,2.375,W+.012,.588,1.016)
            if not head:windows(s,1.066,2.375,W+.013,.588,1.016)
        if airport:
            text('212633','arlanda express',flat(s,mid,1.388,W+.026),0,0,4.987,.427)
        if mono:text(coral,'sentosa',flat(s,7.44,1.425,W+.024),0,0,2.513,.462)
        for d in doors:
            side(black,s,d,2.056,W+.037,1.546,2.329,.066)
            vestibule(s,d,W+.039,1.52,.926,2.26)
            box(amber,-d,.917,s*(W+.041),1.566,.044,.086)
        for d in [L*.35,L*.68]:slit(s,d,3.242,W+.018,.851,.141)
    for d in [L*.32,L*.69]:
        box(grey,-d,H+.055,0,2.48,.154,1.607)
        for j in range(10):box(alloy,-d-1+j*.222,H+.146,0,.132,.029,1.42)
    if airport and not head:pan(5,H,True)
    cityEquipment(kind,W,H,L,head)
    cityTrim(kind,W,L,doors,head)
    finish()
def newdoor(kind,W,col):
    start(kind+'Door')
    for s in (-1,1):
        if kind!='Steam':
            pane(col,.376*s,2.063,W+.049,.742,2.287,.048)
            for j,c in enumerate([black,glass]):pane(c,.369*s,2.396,W+.056+j*.008,.611-j*.06,1.147-j*.068,.089)
            box(steel,.063*s,2.455,W+.083,.048,.155,.029)
            box(amber,.663*s,1.975,W+.066,.067,.067,.014)
        else:
            pane('874024',.265*s,2.02,W+.044,.516,2.091,.02)
            pane(glass,.265*s,2.384,W+.057,.418,.872,.034)
    if kind!='Steam':doorTrim(W+.092,1.483,.924,True)
    finish()
def steamEngine():
    start('Steam')
    coal='242832';brass='e7ab4c';ox='ab2824';boiler='292e32'
    box(iron,-5.4,1.072,0,9.43,.321,1.49)
    def drum(c,d,end,y,r):bar(c,(-d,y,0),(-end,y,0),r,32)
    drum(boiler,1.268,8.52,2.52,1.056)
    drum('43484a',1.22,3.54,2.52,1.07)
    for d in [1.32,2.01,3.58,4.73,6.03,7.45]:drum(steel if d<3 else black,d,d+.072,2.52,1.089)
    for k,(c,r) in enumerate([(gun,1.029),(silver,.967),(iron,.901),(black,.736),(coal,.672),(ox,.254),(brass,.237),(ox,.2)]):
        drum(c,1.23-k*.032,1.31-k*.032,2.52,r)
    text(lamp,'482',lambda x,y:(-.953,y,-x),0,2.52,.343,.142)
    for a in seq(0,2*pi,18)[:-1]:bar(steel,(-1.24,2.52+.819*sin(a),.819*cos(a)),(-1.092,2.52+.819*sin(a),.819*cos(a)),.044)
    for d in [1.956,4.294,6.43]:
        chimney=d<2.1;h=4.476 if chimney else 3.986
        bar(black,(-d,3.33,0),(-d,h,0),.27 if chimney else .429,24,.412)
        bar(coal,(-d,h,0),(-d,h+.141,0),.467,24)
        bar(brass,(-d,h-.048,0),(-d,h+.003,0),.44,24)
    drum(black,.911,1.646,3.587,.302);drum(brass,.881,.913,3.587,.28);drum(lamp,.866,.895,3.587,.201)
    bar(brass,(-5.427,3.674,0),(-5.427,3.924,0),.21,16,.094)
    box(ox,-.798,.941,0,.382,.312,2.662)
    for k in range(-9,10):bar(black,(-.687,.868,k*.137),(-.079-.355*abs(k)/9,.21,k*.146),.043)
    for s in [-1,1]:
        bar(black,(-.08,.214,0),(-.454,.214,s*1.349),.09)
        box(coal,-5.097,1.68,s*1.089,7.331,.135,.611)
        box(brass,-5.097,1.72,s*1.401,7.331,.04,.019)
        strip(steel,[(-1.35,2.784,s*.83),(-1.62,2.861,s*1.087),(-8.66,2.861,s*1.087)],.038)
        for d in [2,3.28,5.75,7.5]:bar(gun,(-d,2.809,s*.945),(-d,2.862,s*1.106),.055)
        for d in [2.93,4.55,6.17,7.79]:
            for z,c,r in [(.851,iron,.757),(.928,steel,.739),(.955,black,.679),(.98,'383e42',.318)]:
                bar(c,(-d,.765,s*(z-.095)),(-d,.765,s*z),r,26)
            for a in seq(0,pi,9)[:-1]:
                v=lambda f:(-d+f*cos(a),.765+f*sin(a),s*.975)
                bar('44494d',v(-.661),v(.661),.051,5)
            bar(brass,(-d,.765,s*.97),(-d,.765,s*1.058),.197,12)
        bar(iron,(-1.077,.955,s*1.02),(-2.141,.955,s*1.02),.388,14)
        box(gun,-5,1.385,s*1.17,5.76,.12,.19)
    for d in [1.59,9.477]:
        for s in [-1,1]:bar(gun,(-d,.451,s*.654),(-d,.451,s*.851),.443,16)
    box('253235',-9.293,2.53,0,2.309,2.828,2.69)
    box(black,-9.288,4.054,0,2.739,.263,2.973)
    box(brass,-9.288,3.958,0,2.781,.048,2.979)
    box(black,-14.25,.871,0,6.76,.38,2.68)
    box(coal,-14.25,1.996,0,6.67,1.934,2.688)
    for d in (12.36,16.22):bogie(d,1.53)
    for s in (-1,1):
        for d in (8.829,9.765):
            for j,c in enumerate([brass,glass]):side(c,s,d,3.189,1.361+j*.012,.824-.11*j,1.086-.1*j,.045)
        text(brass,'482',flat(s,9.256,2.124,1.378),0,0,1.002,.458)
        text(brass,'DURANGO & SILVERTON',flat(s,14.22,1.938,1.374),0,0,5.958,.38)
        for y in (1.142,2.817):box(brass,-14.25,y,s*1.358,6.54,.043,.025)
    for j in range(9):box(black,-12-j*.35,3.114,0,.522,.631-j*.021,2.39)
    steamTrim();moreSteam();finish()
    start('SteamCar')
    box('ffb525',-7.8,2.056,0,15.28,2.434,2.811)
    box('48251b',-7.8,3.376,0,15.58,.338,3.03)
    box(coal,-7.8,3.699,0,14.387,.389,1.963)
    box(iron,-7.8,.82,0,15.36,.222,2.81)
    for d in (2.84,12.76):bogie(d,1.73)
    for s in [-1,1]:
        for j in range(10):
            d=2.715+j*1.129
            side('8c3317',s,d,2.267,1.421,1.042,1.013,.105)
            windows(s,d,2.267,1.423,.907,.902)
        for y in (1.127,1.687,2.861):box('803513',-7.8,y,s*1.414,15.273,.055,.026)
        for d in [1.12,14.48]:
            side(black,s,d,1.994,1.435,1.116,2.218,.041)
            vestibule(s,d,1.439,1.086,.978,2.071)
        text('572312','DURANGO & SILVERTON',flat(s,7.8,3.031,1.43),0,0,4.683,.186)
    gang(.156,1.41,3.47);finish()
for k,w,l,m,n,h,c in newFleet:
    if k=='Steam':steamEngine()
    else:
        transit(k,w,l,h,True)
        if n:transit(k,w,m,c,False)
    newdoor(k,w,{'C30':blueSL,'X3':'e6ac05','Sentosa':coral,'Steam':amber}[k])

