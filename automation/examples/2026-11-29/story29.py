from PIL import Image,ImageDraw,ImageFont,ImageChops
W,H=1080,1920
def base(c1,c2):
    im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
    for y in range(H):
        k=y/H;d.line([(0,y),(W,y)],fill=tuple(int(a+(b-a)*k) for a,b in zip(c1,c2)))
    return im,d
F=lambda s,w='Black':ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf',s)
def ct(d,t,y,s,col,w='Black',st=6):
    f=F(s,w);b=d.textbbox((0,0),t,font=f);d.text(((W-(b[2]-b[0]))/2,y),t,font=f,fill=col,stroke_width=st,stroke_fill=(0,0,0))
def host(im,w,y,fade=420):
    h=Image.open('host.png').convert('RGBA');hh=int(h.height*w/h.width);h=h.resize((w,hh))
    m=Image.new('L',h.size,255);md=ImageDraw.Draw(m)
    for yy in range(h.height-fade,h.height): md.line([(0,yy),(w,yy)],fill=int(255*(1-(yy-(h.height-fade))/fade)))
    h.putalpha(ImageChops.multiply(h.split()[3],m));im.paste(h,((W-w)//2,y),h)
# 1) jumboq karta
im,d=base((30,8,70),(20,40,110))
ct(d,'5 SONIYADA TOPING!',110,84,'#ffe14d')
im,d=base((8,20,60),(60,10,90))
ct(d,'TELEGRAM',120,120,'#ffffff');ct(d,'KANALIMIZDA',250,110,'#22e4ff')
d.rounded_rectangle([90,430,990,720],50,fill='#2a6aff');ct(d,'HAFTANING TOP',460,66,'#ffe14d',st=0);ct(d,'AI VOSITASI',545,80,'#ffffff',st=0);ct(d,'Bepul • darsligingizdan podkast',645,44,'#dfe8ff','Bold',0)
ct(d,'+ AI agentga pul ishonish: 3 qoida',780,46,'#ffe14d','Bold',0)
host(im,740,880)
d=ImageDraw.Draw(im);d.rounded_rectangle([140,1600,940,1720],60,fill='#ffe14d');ct(d,'Profildagi havola',1622,62,'#111111',st=0)
d.polygon([(540,1765),(500,1820),(580,1820)],fill='#ffe14d')
im.save('story_tg.jpg',quality=90);print('ok')
