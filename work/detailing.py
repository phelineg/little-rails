"""Close-range fittings. Distances are in the same local metres as trains.py."""
# Passenger panes retain their own dark glass material in Blender. In WebGL
# the exporter tags their corners for the interior / reflection shader.
coachglass='152b41'
def fastener(s,d,y,z,r=.022,col=silver):
    face(col,*[(-d+r*cos(a),y+r*sin(a),s*z) for a in seq(0,2*pi,6)[:-1]])
def placard(s,d,y,z,width,height):
    side('262e38',s,d,y,z,width,height,.013)
    for k in range(3):
        side('c0ced7',s,d+width*.11*(k==2),y+height*(.25-k*.25),z+.003,width*(.79-.19*(k==2)),height*.076,.002)
def caution(s,d,y,z,size=.114):
    def p(i,j):return (-d+i*size,y+j*size,s*z)
    face('ffca2d',p(-.52,-.43),p(.52,-.43),p(0,.52))
    face(black,*[(x,h,a+s*.004) for x,h,a in [p(-.11,.16),p(.11,.16),p(-.062,-.04),p(.09,-.04),p(-.12,-.33),p(-.026,-.10),p(-.18,-.10)]])
def coupling(x,h):
    # Twin sockets, shock pad, latch and two drooping air hoses.
    box('30353b',x,h,0,.24,.392,.664)
    box('59616a',x+.134,h,0,.042,.343,.575)
    for s in (-1,1):
        for i,(r,c) in enumerate([(.133,steel),(.112,iron),(.084,black if s==1 else gun)]):
            bar(c,(x+.15+i*.02,h,s*.143),(x+.172+i*.02,h,s*.143),r,12)
        strip(black,[(x-.13,h+.04,.41*s),(x+.014,h-.108,.449*s),(x-.044,h-.254,.489*s),(x-.26,h-.287,.56*s),(x-.53,h-.113,.586*s)],.026)
        bar('ce493b' if s==1 else 'e4ac3a',(x-.15,h,.413*s),(x+.035,h,.413*s),.051)
    box(iron,x+.111,h+.22,0,.183,.072,.44)
    for i in range(-2,3):box(amber,x+.208,h+.22,.084*i,.015,.055,.039)
def doorTrim(z,w,base,split=False):
    for s in [-1,1]:
        a=s*(w/2-.063)
        for h in [base+.092,base+1.93]:
            pane(steel,a,h,z,.064,.108,.012)
            pane(gun,a,h,z+.003,.038,.071,.008)
        for k in range(3):
            pane('fbf8dc',a,base+.43+k*.055,z,.044,.027,.001)
    for t in ([-1,1] if split else [0]):
        half=2 if split else 1
        pane(gun,t*w*.25,base+.032,z,(w-.058)/half,.059,.004)
        pane('f8bb29',t*w*.25,base+.065,z+.003,(w-.089)/half,.025,.002)
    if split:
        for t in [-1,1]:pane(black,.009*t,base+1.143,z,.016,2.273,.004)
        for s in [-1,1]:
            pane('eceeee',s*.059,base+1.44,z+.006,.057,.27,.005)
            for k in range(3):pane(iron,s*.059,base+1.34+.076*k,z+.009,.032,.036,.003)
def traction(s,W,L):
    # Body seams, over-centre catches and a fine perforated equipment door.
    z=W+.027
    for d in seq(6.83,L-1.6,4):
        for y in [1.32,1.94,2.58,3.04]:fastener(s,d,y,z+.022,.014,bright)
    for t in (0,1):
        d=(11.91 if fr else 8.44)+t*1.35
        side(iron,s,d,.824,W-.014,1.049,.323,.016)
        for k in range(6):box(trim,-d,.699+k*.049,s*(W-.001),1.014,.016,.018)
        caution(s,d-.639,.854,W-.012,.16)
    d=6.639 if fr else 5.225
    # Vertical cab entry tread, rain gutter, latch and keyway.
    box(steel,-d,3.422,s*(W+.042),1.136,.045,.086)
    for k in range(9):
        for h in [.549,.8,1.034]:box('303b43',-d+.075*(k-4),h,s*(W+.056),.033,.026,.008)
    placard(s,d,1.394,z,.381,.112)
    fastener(s,d-.305,2.18,z+.014,.032)
    caution(s,d-.323,1.582,z+.006,.134)
    # Lamps and inspection doors on the lower nose skirt follow the curvature.
    for d0 in ([3.27,3.94] if fr else [2.91,3.48]):
        y=shape(d0)[1]+.486
        for c,r,k in [(gun,.139,.009),(silver,.111,.014),('444c55',.079,.019)]:
            face(c,*[along(s,d0+r*cos(t),y+r*sin(t),k) for t in seq(0,2*pi,14)[:-1]])
    if not fr:
        for i in range(6):
            strip(steel,[along(s,d,1.96+i*.047,.018) for d in [1.99,2.29,2.62]],.009)
        for d in [1.762,2.749,4.087]:
            strip(iron,[along(s,d,y,.012) for y in seq(shape(d)[1]+.204,shape(d)[0]-shape(d)[3]-.08,6)],.008)
    else:
        for d in [4.215,4.611,5.08]:
            bar(gun,along(s,d,1.396,.01),along(s,d,1.396,.042),.022,6)
        for d in [4.173,4.744]:
            strip(steel,[along(s,d,y,.017) for y in (1.187,1.565)],.009)
        for y in (1.187,1.565):strip(steel,[along(s,d,y,.017) for d in (4.173,4.452,4.744)],.009)
    # Pantograph feeder bus, surge protection and isolator.
    y=4.083 if fr else 3.987
    for d in [L-5.8,L-6.49]:
        bar(steel,(-d,y,.72*s),(-d,y+.357,.72*s),.043)
        for k in range(5):bar('7c493c',(-d,y+.04+k*.052,s*.72),(-d,y+.072+k*.052,s*.72),.112)
    strip('c58258',[(-L+5.8,y+.36,.72*s),(-L+6.49,y+.36,.72*s),(-L+7.61,y+.17,.79*s)],.026)
def expressTrim(s,W,L,head):
    if japan and head:
        # The N700S has service hatches and recessed vents aft of the headlights.
        for d in [1.17,3.28,5.08,8.52,11.86]:
            strip(cool,[loftRoof(d,s*u,.012) for u in seq(.86 if d>5 else .12,1,13)],.006)
            h,b,w,r=shape2(d)
            strip(cool,[(-d,h-r,s*(w+.006)),(-d,.973,s*(w+.006))],.006)
        for d in (3.99,9.614,11.196):
            w=shape2(d)[2]
            for i in range(6):
                face(trim,*[(-u,y,s*(shape2(u)[2]+.012)) for u,y in [(d-.438,.43+i*.068),(d+.438,.43+i*.068),(d+.438,.466+i*.068),(d-.438,.466+i*.068)]])
            for t in (-1,1):fastener(s,d+t*.498,.764,shape2(d+t*.498)[2]+.012)
        for d in [8.037,8.533,9.033]:
            strip('456493',[loftRoof(d,s*u,.013) for u in seq(.596,.809,8)],.007)
        text(cobalt,'J30',flat(s,10.934,1.514,W+.021),0,0,.44,.155)
        fastener(s,12.068,2.694,W+.012,.074,gun)
        for d in (13.201,14.426):box(cool,-d,2.386,s*(W+.022),.015,1.437,.012)
    if japan:
        side('102635',s,L-2.233,2.978,W+.029,.881,.164,.023)
        text('ffc560','NOZOMI',flat(s,L-2.233,2.978,W+.037),0,0,.591,.084)
        # Recessed underframe access doors, fasteners and small caution triangles.
        for d in seq(14.86 if head else 2.67,L-2.51,6):
            side(trim,s,d,.808,W+.009,.145,.062,.015)
            side(iron,s,d,.808,W+.013,.102,.033,.009)
            fastener(s,d-.172,.548,W+.011,.019,gun)
            fastener(s,d+.172,.548,W+.011,.019,gun)
        placard(s,L-3.738,1.194,W+.02,1.413,.134)
    elif kiss:
        for d in access('ER1',head):
            box('476183',-d,3.003,s*(W+.035),1.593,.051,.056)
            placard(s,d+.911,1.264,W+.041,.362,.151)
        if head:
            couplingZ=1.503
            for y in [1.12,1.293,1.465]:side(silver,s,3.706,y,couplingZ+.031,.566,.049,.008)
            side(black,s,3.966,2.159,W+.053,.111,.183,.012)
            box(silver,-3.882,2.186,s*(W+.074),.209,.033,.028)
            for d in [4.92,5.56,6.21]:slit(s,d,.638,W+.022,.535,.232)
    else:
        if head:
            for d in [2.378,4.298,5.526]:
                h,b,w,r=shape2(d)
                strip('862437',[(-d,y,s*(w+.009)) for y in [b+.159,h-r]],.009)
            for t in [-1,1]:bar(steel,(-7.186+.408*t,1.418,s*(W+.048)),(-7.186+.408*t,2.736,s*(W+.048)),.017)
            side(black,s,7.44,2.075,W+.033,.09,.16,.012)
            box(bright,-7.35,2.103,s*(W+.047),.238,.034,.029)
            for i in range(6):box(trim,-6.127,1.012+i*.053,s*(W+.006),.692,.016,.019)
        for d in (L-7.5,L-6.4,L-5.3):hatch(s,d,1.004,W+.015,.987,.408,'ac2830')
        placard(s,L-1.07,1.128,W+.019,.737,.101)
def cityTrim(kind,W,L,doors,head):
    metro=kind=='C30';airport=kind=='X3';mono=kind=='Sentosa'
    if head and not mono:coupling(.181,.476)
    for s in [-1,1]:
        if head:
            d=2.416 if metro else 4.019 if airport else 2.714
            z=W+.042
            side(black,s,d-.305,1.775,z,.091,.171,.016)
            box(silver,-d+.227,1.811,s*(z+.028),.203,.031,.034)
            for h in [1.211,2.1,2.913]:box(steel,-d-.412,h,s*z,.031,.155,.029)
            for h in [.547,.742,.901]:
                box(gun,-d,h,s*(W-.048),.734,.086,.173)
                box(amber,-d,h,s*(W+.052),.724,.037,.03)
            placard(s,d,1.243,z,.356,.108)
            if metro:
                hatch(s,1.221,1.283,W+.021,.559,.489,enamel)
                text(iron,'C30',flat(s,3.201,2.464,W+.026),0,0,.236,.071)
            if airport:
                text(night,'A-Train',flat(s,3.168,1.336,W+.039),0,0,.661,.147)
        for d in doors:
            box(alloy,-d,3.268,s*(W+.043),1.652,.041,.067)
            side(iron,s,d-.869,1.919,W+.033,.121,.226,.018)
            fastener(s,d-.869,1.92,W+.042,.043,green)
            side('253e51',s,d+.893,2.438,W+.044,.159,.219,.019)
            fastener(s,d+.893,2.467,W+.047,.037,bright)
            box(bright,-d-.893,2.383,s*(W+.047),.081,.018,.009)
        for d in seq(4.14,L-2.19,7):
            box(iron,-d,.792,s*(W+.02),.018,.295,.026)
            fastener(s,d-.138,.818,W+.031,.023)
            fastener(s,d+.138,.818,W+.031,.023)
        if not mono:
            for d in (L*.45,L*.56):
                slit(s,d,.524,W-.108,1.238,.324)
        else:
            for d in [2.86,5.91,7.47,9.03,11.88]:side('af2639',s,d,.294,W-.114,1.163,.153,.026)
        if metro:
            for d in [6.9,L-2.487]:placard(s,d,1.202,W+.023,.535,.097)
        for d in [L*.32,L*.69]:
            for a in (-1,1):box(iron,-d+a*1.213,(3.86 if airport else 3.71),s*.816,.056,.106,.054)
def steamTrim():
    brass='d69a44'
    for s in [-1,1]:
        # Air tanks and copper feed pipes, separate runs with elbow joints.
        bar('2b3439',(-3.103,2.089,s*1.058),(-5.788,2.089,s*1.058),.243,14)
        for d in [3.177,3.631,5.194,5.721]:bar(gun,(-d-.045,2.089,s*1.058),(-d+.045,2.089,s*1.058),.259,14)
        for k in [0,1]:
            a=2.34+.154*k
            strip('b77a48' if k else steel,[(-1.693,1.5,s*1.269),(-2.082,a-.163,s*1.206),(-2.251,a,s*1.203),(-6.683,a,s*1.18),(-7.184,a-.384,s*1.184),(-8.448,a-.384,s*1.184)],.035)
        for d in [2.067,3.61,4.848,6.18,7.385]:
            for a in seq(.24,1.441,10):
                face(steel,*[(-d+.026*cos(t),2.52+1.104*sin(a)+.023*sin(t)*cos(a),s*(1.104*cos(a)-.023*sin(t)*sin(a))) for t in seq(0,2*pi,6)[:-1]])
        for i in range(9):
            box(gun,-16.862,1.06+i*.237,1.47*s,.526,.039,.037)
        for d in [16.59,17.13]:bar(steel,(-d,.947,1.47*s),(-d,3.118,1.47*s),.021)
        for d in seq(11.02,17.39,29):
            for h in [1.256,2.701]:fastener(s,d,h,1.368,.027,trim)
        box(black,-1.621,3.267,s*.948,.359,.354,.267)
        bar('f8c575',(-1.463,3.263,s*.948),(-1.411,3.263,s*.948),.099,12)
        bar(iron,(-.213,1.046,s*1.155),(-1.504,1.852,s*1.259),.032)
        for h in [2.485,2.817,3.17]:box(steel,-1.052,h,s*.697,.087,.114,.241)
        for i in range(4):box('704832',-9.78,.41+i*.227,1.437*s,.64,.061,.245)
        for d in [9.44,10.124]:bar(brass,(-d,.527,s*1.5),(-d,2.48,s*1.5),.023)
    for i in range(3):
        d=7.538+i*.184
        bar(brass,(-d,3.368,.277),(-d,4.16-.088*i,.277),.066,12)
    box('14191d',-.401,.983,0,.522,.236,.26)
    for h in [2.088,2.967]:box(gun,-1.064,h,0,.063,.071,1.123)
    # Irregular lumps of coal above the tender rim.
    import random
    rng=random.Random(482)
    for i in range(146):
        d=rng.uniform(11.73,15.123);z=rng.uniform(-1.15,1.15);r=rng.uniform(.077,.236)
        bar(rng.choice(['161b21','343638','232529']),(-d,3.177,z),(-d+.07,3.569-.176*abs(z)+rng.uniform(-.041,.14),z),r,6,r*.57)
def vestibule(s,d,z,width,base,height):
    # Shallow, layered recess behind the sliding panels. The shell stays
    # watertight and the door can sit flush when closed.
    span=width*.84
    def panel(c,x,y,w,h,t,r=.01):side(c,s,d+x,base+y,z+t,w,h,r)
    panel('4c5558',0,height*.511,span,height*.925,.000)
    panel('2c3944',0,height*.52,span*.68,height*.815,.0008,.04)
    panel('101c29',0,height*.611,span*.516,height*.426,.0016,.07)
    panel('35546a',0,height*.619,span*.45,height*.352,.0024,.058)
    panel('96a3a2',0,height*.447,span*.558,.025,.0029)
    panel('ffeac0',0,height*.936,span*.805,.057,.003)
    for t in [-1,1]:
        panel('b6bdba',span*.415*t,height*.541,span*.085,height*.671,.001)
        panel('f2b841',span*.382*t,height*.541,.028,height*.62,.003)
    panel('666b70',0,height*.123,span,.132,.003)
    panel('9ba3a4',0,height*.156,span,.018,.004)
    panel('f8c440',0,height*.053,span,.03,.004)
