#!/usr/bin/env python3
"""Regenerates the Plate Estimate Pro Gumroad listing images (typographic, no food photos).
Run: python3 make_assets.py   (needs Pillow + Liberation Sans fonts)
Outputs: cover-1-main.png, cover-2-how-it-works.png, cover-3-free-vs-pro.png (1280x720 each),
         thumbnail.png (1200x1200)."""
from PIL import Image, ImageDraw, ImageFont
FB="/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
FR="/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
BG1=(28,40,50); BG2=(22,30,38); CREAM=(243,239,230); GREY=(200,208,216); GOLD=(232,200,114)
S=2  # supersample
def font(p,px): return ImageFont.truetype(p,px*S)
def canvas(w,h): return Image.new("RGB",(w*S,h*S),BG2)
def fit(d,text,path,px,maxw):
    while px>10 and d.textlength(text,font=font(path,px))>maxw*S: px-=2
    return px
def T(d,xy,text,path,px,fill,maxw=None):
    if maxw: px=fit(d,text,path,px,maxw)
    d.text((xy[0]*S,xy[1]*S),text,font=font(path,px),fill=fill)
    return px
def plate(d,cx,cy,r):
    def circ(rad,w,col):
        d.ellipse([(cx-rad)*S,(cy-rad)*S,(cx+rad)*S,(cy+rad)*S],outline=col,width=int(w*S))
    circ(r,r*0.04,CREAM); circ(r*0.72,r*0.02,CREAM)
    rr=r*0.72; w=r*0.04
    d.arc([(cx-rr)*S,(cy-rr)*S,(cx+rr)*S,(cy+rr)*S],start=-55,end=10,fill=GOLD,width=int(w*S))
def out(im,name):
    im.resize((im.width//S,im.height//S),Image.LANCZOS).save(name,optimize=True); print(name,Image.open(name).size)
def cover1():
    im=canvas(1280,720); d=ImageDraw.Draw(im)
    d.rectangle([0,0,640*S,720*S],fill=BG1)
    plate(d,320,360,200)
    x=690; mw=540
    T(d,(x,150),"Plate Estimate",FB,84,CREAM,mw)
    T(d,(x,250),"Photo calorie estimates",FR,46,GREY,mw)
    T(d,(x,310),"that run on your device",FR,46,GREY,mw)
    T(d,(x,460),"No upload  ·  No account",FR,42,GOLD,mw)
    T(d,(x,520),"3 free scans a day  ·  $5 Pro",FR,42,GOLD,mw)
    out(im,"cover-1-main.png")
def cover2():
    im=canvas(1280,720); d=ImageDraw.Draw(im); d.rectangle([0,0,1280*S,720*S],fill=BG1)
    T(d,(80,70),"How Plate Estimate works",FB,64,CREAM,1120)
    steps=[("1","Add a meal photo","or pick the dish by hand"),("2","Confirm the dish","and choose your portion"),("3","See a rough range","not an exact number")]
    for i,(n,a,b) in enumerate(steps):
        x=80+i*400; y=230
        d.rounded_rectangle([x*S,y*S,(x+360)*S,(y+250)*S],radius=24*S,fill=BG2)
        T(d,(x+30,y+20),n,FB,84,GOLD)
        T(d,(x+30,y+135),a,FB,34,CREAM,None)
        T(d,(x+30,y+185),b,FR,26,GREY,None)
    T(d,(80,540),"The AI model runs in your browser. Your photo is never uploaded.",FR,36,GOLD,1120)
    T(d,(80,610),"Estimates only, not medical or nutrition advice.",FR,28,GREY,1120)
    out(im,"cover-2-how-it-works.png")
def cover3():
    im=canvas(1280,720); d=ImageDraw.Draw(im); d.rectangle([0,0,1280*S,720*S],fill=BG1)
    T(d,(80,60),"Free, or Pro for $5 one-time",FB,60,CREAM,1120)
    cols=[("Free",["3 photo scans a day","Pick dishes by hand, unlimited","Today's log"],BG2,CREAM),
          ("Pro  ·  $5 one-time",["Unlimited photo scans","History of past days","CSV export of your log"],BG2,GOLD)]
    for i,(h,items,bg,hc) in enumerate(cols):
        x=80+i*580; y=190
        d.rounded_rectangle([x*S,y*S,(x+540)*S,(y+360)*S],radius=24*S,fill=bg,outline=(hc if i else None),width=3*S)
        T(d,(x+36,y+30),h,FB,48,hc,470)
        for j,it in enumerate(items):
            T(d,(x+36,y+130+j*68),"•  "+it,FR,31,CREAM,None)
    T(d,(80,590),"Try the free version first: fecklesspleb.github.io/plate-estimate",FR,34,GOLD,1120)
    T(d,(80,640),"Pro is a supporter unlock stored in your browser. The free version works without it.",FR,26,GREY,1120)
    out(im,"cover-3-free-vs-pro.png")
def thumb():
    im=canvas(1200,1200); d=ImageDraw.Draw(im); d.rectangle([0,0,1200*S,1200*S],fill=BG2)
    plate(d,600,470,330)
    T(d,(0,0),"",FB,10,CREAM)
    f=font(FB,110); w=d.textlength("Plate Estimate",font=f)/S
    d.text(((1200-w)/2*S,880*S),"Plate Estimate",font=f,fill=CREAM)
    f=font(FR,52); t="On-device photo calorie estimates"; w=d.textlength(t,font=f)/S
    d.text(((1200-w)/2*S,1020*S),t,font=f,fill=GREY)
    out(im,"thumbnail.png")
cover1();cover2();cover3();thumb()
