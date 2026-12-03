// ===== 2026-12-02: 3D horror (hitlar uslubi) umumiy rekvizitlar + qisqa OBUNA/LIKE oxiri =====
// Hitlar (7-PALATA 114k, DADAM 56k, TIRNOQ 22.6 s tomosha) uslubi: blokli 3D, katta ko'k subtitr, har 2-3 s yangi kadr.
// Oxiri: qora ekran YO'Q — tugmalar oxirgi sahna USTIDA, jami <=4.5 s.
function wm(T){ctx.save();ctx.globalAlpha=.75;txt('@jasur.ai_',W2/2,H2-60,28,'#fff',6,'center','Inter',800);ctx.restore()}
// --- oxiri: "SIZ NIMA QILARDINGIZ?" + OBUNA (1-gap) + LIKE (2-gap), sahna ko'rinib turadi
function ctaEnd(T,u,stage,l1,l2){
 const a=stage?1:ease(clamp(u*4,0,1));
 // tepa va past qorong'i gradient, o'rtadagi sahna ochiq
 let g=ctx.createLinearGradient(0,0,0,760);g.addColorStop(0,`rgba(0,0,0,${.78*a})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W2,760);
 ctx.save();ctx.globalAlpha=a;fitTxt('SIZ NIMA QILARDINGIZ?',W2/2,175,62,660,'#ffe14d',12);ctx.restore();
 const btn=(y,lab,p,red)=>{if(p<=0)return;const s=ease(clamp(p,0,1));ctx.save();ctx.globalAlpha=s;fitTxt(lab,W2/2,y-78,40,640,'#ffffff',9);
  ctx.translate(W2/2,y);const k=(.75+.25*s)*(1+.05*sin(T*9));ctx.scale(k,k);ctx.shadowColor=red?'rgba(255,0,60,.8)':'rgba(255,255,255,.6)';ctx.shadowBlur=36;
  pill(0,0,540,112,red?'#ff1744':'#ffffff');ctx.shadowBlur=0;
  if(red){txt('➕  OBUNA BO‘LING',0,4,50,'#fff',0)}else{heart(-150,10,44,'#ff2a55');txt('LIKE BOSING',36,4,50,'#111',0)}ctx.restore()};
 btn(370,l1,stage?1:clamp(u*3-.2,0,1),1);
 if(stage)btn(590,l2,clamp(u*3,0,1),0);
 if(stage){const k=clamp(u*2-.6,0,1);if(k>0){ctx.save();ctx.globalAlpha=k;pill(W2/2,1080,520,70,'rgba(0,0,0,.6)');txt('📤 Qo‘rqoq do‘stingga yubor',W2/2,1082,32,'#fff',0,'center','Inter',800);ctx.restore()}
  // barmoq OBUNA tugmasiga
  const cp=clamp(u*1.8-.5,0,1);if(cp>0){ctx.save();ctx.font='80px "Noto Color Emoji"';ctx.textAlign='center';ctx.fillText('👆',lerp(W2*.86,W2/2+170,ease(cp)),lerp(760,430,ease(cp)));ctx.restore()}}}
function hookPulse(T){const k=.5+.5*sin(T*7);ctx.save();ctx.globalAlpha=.18*k;ctx.fillStyle='#ff0000';ctx.fillRect(0,0,W2,H2);ctx.restore()}
// --- qarashlar
const KID={...LK.boy,shirt:'#2f7de1',pants:'#2b2f3a',hair:'#1a120c'};
const BOBO={...LK.guest,coat:'#3a3f4a',belt:'#7a5a2a',beard:'#d8d8d8'};
const BUVI={...LK.kampir,shirt:'#6a3a5e',dress:'#5a2d4c'};
const DADA={...LK.dad};
const ONA={...LK.mom};
const GHOST={...LK.kampir,shirt:'#141018',dress:'#0c0810',hatCol:'#2a2428',skin:'#a8a098'};
// --- rekvizitlar
function clock(x,z,ry,T,o={}){const m=chain(M.T(x,0,z),M.RY(ry));const W='#5a3418',D='#3a2010';
 BM(chain(m,M.T(0,2.6,0)),1.9,5.2,1.1,W);BM(chain(m,M.T(0,6.3,0)),2.5,2.4,1.3,W);BM(chain(m,M.T(0,7.65,0)),2.7,.3,1.4,D);BM(chain(m,M.T(0,.15,0)),2.3,.3,1.4,D);
 BM(chain(m,M.T(0,2.8,.56)),1.3,3.6,.05,'#1a0c06');BM(chain(m,M.T(0,6.3,.66)),1.9,1.9,.06,'#f2ead2',o.glow?.6:.15);
 const tm=o.time||[2,17];const hm=chain(m,M.T(0,6.3,.72));
 const hand=(ang,len,w,c)=>BM(chain(hm,M.RZ(-ang),M.T(0,len/2,0)),w,len,.04,c);
 hand((tm[0]+tm[1]/60)/12*2*PI,.55,.12,'#1a1a1a');hand(tm[1]/60*2*PI,.8,.08,'#1a1a1a');BM(hm,.16,.16,.05,'#b01010');
 for(let i=0;i<12;i++){const a=i/12*2*PI;BM(chain(hm,M.RZ(-a),M.T(0,.82,0)),.06,.14,.03,'#333')}
 const sw=o.stopped?0:sin(T*3)*.35;const pm=chain(m,M.T(0,4.5,.62),M.RZ(sw),M.T(0,-1.2,0));BM(pm,.06,2.2,.04,'#c9a24a',.3);BM(chain(pm,M.T(0,-1.1,0)),.45,.45,.06,'#e8c050',.5)}
function cradle(x,z,T,o={}){const r=o.rock?sin(T*2.2)*.22:0;const m=chain(M.T(x,0,z),M.RX(r*.15));
 for(const sz of[-1.6,1.6]){BM(chain(m,M.T(0,1.6,sz)),.25,3.2,.25,'#8a5a2a');BM(chain(m,M.T(0,.12,sz)),2.4,.24,.3,'#6a4020')}
 BM(chain(m,M.T(0,3.3,0)),.3,.3,3.6,'#8a5a2a');
 const b=chain(m,M.T(0,1.7,0),M.RX(r));BM(b,1.6,.9,2.8,'#b0582a');BM(chain(b,M.T(0,.25,1.42)),1.5,.5,.04,'#e8c040',.2);
 for(let i=0;i<5;i++)BM(chain(b,M.T(-.6+i*.3,.15,1.43)),.14,.14,.04,['#d23a3a','#3a8ad6','#e8e8e8','#3aa65a','#e8c040'][i],.3);
 BM(chain(b,M.T(0,.42,0)),1.4,.12,2.5,o.blanket||'#d84a7a');if(o.dent){BM(chain(b,M.T(0,.49,-.1)),.7,.04,1.1,'#3a0a1a');BM(chain(b,M.T(0,.49,-.85)),.5,.04,.45,'#3a0a1a')}}
function sheep(x,z,ry,T,o={}){const m=chain(M.T(x,0,z),M.RY(ry),M.S(o.s||1,o.s||1,o.s||1));const g=o.still?0:sin(T*2+x)*.04;
 BM(chain(m,M.T(0,1.6+g,0)),1.9,1.5,2.7,o.col||'#ecebe4');BM(chain(m,M.T(0,2.1+g,1.5)),.9,1,1,'#2a2420');
 BM(chain(m,M.T(-.55,2.4+g,1.3)),.35,.2,.5,'#2a2420');BM(chain(m,M.T(.55,2.4+g,1.3)),.35,.2,.5,'#2a2420');
 if(o.eyes){BM(chain(m,M.T(-.22,2.25+g,2.02)),.18,.14,.03,'#ff2020',1.6);BM(chain(m,M.T(.22,2.25+g,2.02)),.18,.14,.03,'#ff2020',1.6)}
 for(const sx of[-.6,.6])for(const sz of[-.9,.9])BM(chain(m,M.T(sx,.45,sz)),.3,.9,.3,'#2a2420')}
function dog(x,z,ry,T,o={}){const m=chain(M.T(x,0,z),M.RY(ry));const bark=o.bark&&sin(T*14)>0?.25:0;
 BM(chain(m,M.T(0,1.4,0)),1.1,1,2.4,'#8a5a2a');BM(chain(m,M.T(0,2.2,1.3)),1,1,1.1,'#8a5a2a');BM(chain(m,M.T(0,1.9-bark*.3,1.95)),.6,.4+bark,.5,'#6a4020');
 BM(chain(m,M.T(-.45,2.75,1.2)),.3,.5,.3,'#5a3a1a');BM(chain(m,M.T(.45,2.75,1.2)),.3,.5,.3,'#5a3a1a');BM(chain(m,M.T(-.22,2.35,1.86)),.14,.14,.03,'#111');BM(chain(m,M.T(.22,2.35,1.86)),.14,.14,.03,'#111');
 BM(chain(m,M.T(0,1.9,-1.4),M.RX(-.8+sin(T*(o.scared?0:9))*.3)),.2,.2,1,'#8a5a2a');for(const sx of[-.35,.35])for(const sz of[-.8,.8])BM(chain(m,M.T(sx,.45,sz)),.3,.9,.3,'#7a4a22')}
function mountains(){const c=['#1c2438','#232c44','#1a2034'];for(let i=0;i<7;i++){const x=-60+i*20,s=14+hash(i)*10;R.box(chain(M.T(x,0,-70-hash(i+3)*20),M.RY(.78),M.RZ(0),M.S(s,s*1.4,s)),c[i%3])}}
function pasture(o={}){B(0,-.5,-20,120,.5,120,o.ground||'#2a3a2a');mountains();for(let i=0;i<8;i++)B(-30+hash(i)*60,0,-25-hash(i+2)*25,1.4,1,1.2,'#3a3a38')}
function fogBand(T,y=.62,a=.5){ctx.save();for(let i=0;i<5;i++){const yy=H2*y+i*40+sin(T*.4+i)*12;const g=ctx.createLinearGradient(0,yy-60,0,yy+60);g.addColorStop(0,'rgba(200,210,225,0)');g.addColorStop(.5,`rgba(200,210,225,${a*.35})`);g.addColorStop(1,'rgba(200,210,225,0)');ctx.fillStyle=g;ctx.fillRect(0,yy-60,W2,120)}ctx.restore()}
function tut(x,z,T,o={}){const sw=sin(T*1.4)*.05+(o.shake?sin(T*16)*.12:0);B(x,0,z,1.6,7,1.6,'#4a3020');B(x-1.2,5.5,z,2.6,.8,.8,'#4a3020',0,.4);
 const m=chain(M.T(x,7,z),M.RZ(sw));const L=o.leaf||'#2e5a2e';BM(chain(m,M.T(0,1.6,0)),8,3.2,7,L);BM(chain(m,M.T(-2.5,3.6,.5)),5,2.4,5,L);BM(chain(m,M.T(2.2,3.8,-.6)),4.6,2.4,5,L);BM(chain(m,M.T(0,5.4,0)),4,1.8,4,L);
 for(let i=0;i<14;i++)BM(chain(m,M.T(-3+hash(i)*6,.2+hash(i+5)*2.2,3.3+hash(i+9)*.4)),.3,.3,.3,'#3a1030');
 if(o.eyes){BM(chain(m,M.T(-.5,2.4,3.55)),.35,.22,.05,'#ffe23a',1.8);BM(chain(m,M.T(.5,2.4,3.55)),.35,.22,.05,'#ffe23a',1.8)}
 if(o.bundle){const bm=chain(m,M.T(1.2,7.7,0),M.RZ(.3));const br=1+(o.breath?.08*sin(T*4):0);BM(chain(bm,M.S(br,br,br)),1.4,2.6,1.4,'#c43a6a');BM(chain(bm,M.T(0,0,.72)),1.2,2.2,.04,'#f2c94c',.1)}}
function sori(x,z,o={}){for(const sx of[-2.4,2.4])for(const sz of[-1.6,1.6])B(x+sx,0,z+sz,.3,1.6,.3,'#6a4020');B(x,1.6,z,5.2,.3,3.6,'#8a5a2a');B(x,1.9,z,4.8,.25,3.2,o.kurpa||'#3a6ac4');B(x,2.15,z-1.2,1.4,.35,.8,'#f2f2f2')}
function yard(o={},T=0){B(0,-.5,-6,60,.5,60,'#4a3e30');B(0,0,-26,60,5,.6,'#b8a07a');B(-28,0,-6,.6,5,60,'#b09a78');B(26,0,-6,.6,5,60,'#b09a78');
 B(-14,0,-20,14,9,8,'#c9b48e');win(-14,4.5,-15.9,0,2.6,2.4,o.win||'#ffd27a',o.dark?.1:.8);door(-9,-15.9,0,0,'#6b3f26')}
function broom(x,z,T,o={}){const mv=o.move?sin(T*5)*1.2:0,tl=o.move?.35+sin(T*5)*.2:.25;const m=chain(M.T(x+mv,0,z),M.RZ(tl));
 BM(chain(m,M.T(0,3,0)),.18,4.2,.18,'#b8863a');BM(chain(m,M.T(0,.6,0)),1.1,1.2,.35,'#e0c070');BM(chain(m,M.T(0,1.25,0)),.8,.15,.3,'#a02a2a')}
function trash(x,z,n=6,c='#5a5040'){for(let i=0;i<n;i++)B(x+(hash(i)-.5)*2.4,0,z+(hash(i+3)-.5)*1.6,.35+hash(i+5)*.3,.12,.3,i%2?c:'#8a7a5a')}
function kitchen(o={},T=0){room({W:24,D:22,H:11,wall:o.wall||'#c8c0a8',wall2:'#b8b098',floor:'#6a5a48'});B(-6,0,-10,8,3.4,1.6,'#e8e8e8');B(-6,3.4,-10,8.2,.2,1.8,'#8a8a8a');B(5,0,-10,3,3.6,1.8,'#d0d0d0');B(5,3.6,-10,1,.3,1,'#333');
 for(let i=0;i<4;i++)piyola(-8.5+i*1.3,3.6,-10);B(0,0,0,5,2.6,3,'#8a5a32');B(0,2.6,0,5.4,.15,3.4,'#a06a3a');door(11.7,2,-PI/2,o.door||0,'#6b3f26');if(o.bulb!==false)bulb(0,9.2,-2,o.lit===undefined?1:o.lit)}
function chair(x,z,ry,o={}){const m=chain(M.T(x,0,z),M.RY(ry));for(const sx of[-.9,.9])for(const sz of[-.9,.9])BM(chain(m,M.T(sx,1,sz)),.25,2,.25,'#6a4020');BM(chain(m,M.T(0,2.1,0)),2.2,.3,2.2,'#8a2a3a');BM(chain(m,M.T(0,3.8,-1)),2.2,3.2,.3,'#8a2a3a');
 if(o.prints){for(const sx of[-.45,.45]){BM(chain(m,M.T(sx,2.27,.1)),.42,.04,1.1,'#1a2a4a',.1);BM(chain(m,M.T(sx,2.28,.75)),.5,.04,.3,'#1a2a4a',.1)}}}
function blackCat(x,z,ry,T,o={}){const m=chain(M.T(x,o.y||0,z),M.RY(ry),M.S(o.s||1,o.s||1,o.s||1));BM(chain(m,M.T(0,.8,0)),1,1,2,'#0c0c10');BM(chain(m,M.T(0,1.6,1.1)),1.1,1,1,'#0c0c10');
 BM(chain(m,M.T(-.35,2.2,1.1)),.25,.4,.25,'#0c0c10');BM(chain(m,M.T(.35,2.2,1.1)),.25,.4,.25,'#0c0c10');BM(chain(m,M.T(-.25,1.7,1.62)),.2,.16,.04,'#ffe23a',1.8);BM(chain(m,M.T(.25,1.7,1.62)),.2,.16,.04,'#ffe23a',1.8);
 BM(chain(m,M.T(0,1.2,-1.3),M.RX(.6+sin(T*4)*.3)),.2,.2,1.5,'#0c0c10');for(const sx of[-.35,.35])for(const sz of[-.7,.7])BM(chain(m,M.T(sx,.15,sz)),.3,.5,.3,'#0c0c10')}
function library(o={},T=0){room({W:26,D:30,H:12,wall:'#5a4a3a',wall2:'#4a3a2a',floor:'#4a3020'});const cols=['#a83a3a','#3a6aa8','#3a8a4a','#c8a040','#6a3a8a','#d07030'];
 for(let r=0;r<3;r++)for(const sx of[-7,7]){const z=-4-r*7,x=sx;B(x,0,z,5,8,1.2,'#5a3820');for(let s=0;s<4;s++){B(x,.2+s*2,z,4.8,.15,1.3,'#3a2410');for(let k=0;k<9;k++)B(x-2.1+k*.52,.35+s*2,z+.1,.4,1.4+hash(k+s*9+r)*.4,1,cols[(k+s+r)%6])}}
 B(0,0,-14.6,8,9,1.2,'#3a2410');for(let s=0;s<4;s++)B(0,.2+s*2.2,-14.4,7.6,.15,1,'#2a1808');if(!o.noBook)B(1.5,6.85,-14.2,.6,1.6,1,'#050505',o.glow?.4:0);
 bulb(0,10.5,-6,o.lit===undefined?1:o.lit,'#ffe6b0')}
function openBook(x,y,z,o={}){B(x-.85,y,z,1.6,.12,2.1,'#f2ead6',.2);B(x+.85,y,z,1.6,.12,2.1,'#f2ead6',.2);B(x,y-.05,z,3.4,.1,2.3,'#050505')}
function textCard(T,u,lines,o={}){const s=ease(clamp(u*3,0,1));if(s<=0)return;ctx.save();ctx.translate(W2/2,o.y||470);ctx.rotate(o.rot||-.03);ctx.scale(.6+.4*s,.6+.4*s);ctx.globalAlpha=s;
 ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=40;ctx.fillStyle='#efe6d2';ctx.fillRect(-280,-lines.length*42-50,560,lines.length*84+100);ctx.shadowBlur=0;
 lines.forEach((l,i)=>{ctx.font='italic 700 44px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=i==lines.length-1&&o.redLast?'#b01010':'#2a1a10';ctx.fillText(l,0,-(lines.length-1)*42+i*84)});ctx.restore()}
// ===== 2026-12-03: yangi rekvizitlar (quduq, televizor, kir dor, chodir, qor izlari, kamera xonasi) =====
const QOR={...LK.guest,coat:'#2a3a2a',belt:'#1a1a1a',hat:'cap',hatCol:'#1a2a1a',beard:'#cfcfcf'};
const OLDKID={...LK.kid,shirt:'#2a2a50',pants:'#2a2a50',tie:'#d02020',skin:'#cfc8c0',hair:'#101010'};
const WHITEHAIR={...LK.kampir,hat:undefined,hair:'#eeeeee',longhair:'#eeeeee',shirt:'#d8d8d0',dress:'#c8c8c0',skin:'#cfc8be'};
const USTOZA={...LK.teacher,longhair:'#3a2a1a',tie:undefined,coat:'#5a3a6a'};
const GHGIRL={...LK.girl,skin:'#d0c8c0',shirt:'#2a2a3a',dress:'#2a2a3a',eyeGlow:'#ff2020'};
const STRANGER={...LK.man,shirt:'#c8c8c0',pants:'#8a8a80',skin:'#c8d0d8',hair:'#101010'};
function moon(){B(-30,40,-80,7,7,1,'#f2f2ff',1.6)}
function well(x,z,T,o={}){if(o.filled){B(x,0,z,3.6,.08,3.6,'#5a4a38');for(let i=0;i<6;i++)B(x-1.4+hash(i)*2.8,0,z-1.4+hash(i+4)*2.8,.2,.4,.2,'#3a6a2a');return}
 const S='#7a7a72',S2='#6a6a64';B(x-1.5,0,z,.7,1.8,3.7,S);B(x+1.5,0,z,.7,1.8,3.7,S2);B(x,0,z-1.5,2.3,1.8,.7,S2);B(x,0,z+1.5,2.3,1.8,.7,S);
 B(x,0,z,2.3,1.2,2.3,o.waterCol||'#08142e',.15);B(x+.55,1.2,z-.45,.4,.02,.4,'#eef2ff',1.4);
 B(x-1.6,1.8,z,.25,3.4,.25,'#5a3a1a');B(x+1.6,1.8,z,.25,3.4,.25,'#5a3a1a');B(x,5,z,3.6,.25,.25,'#5a3a1a');B(x,4.2,z,.6,.7,.6,'#6a5a4a');B(x,4.6,z,.04,.5,.04,'#222')}
function faceUp(x,y,z,s,mood,T){const k=s;B(x,y,z,1.3*k,.2*k,1.6*k,'#f1c99a');B(x,y,z-.75*k,1.36*k,.24*k,.4*k,'#1a120c');
 const ec=mood=='evil'?'#ff2020':'#16161c',em=mood=='evil'?1.4:0;B(x-.3*k,y+.2*k,z-.15*k,.22*k,.03,.22*k,ec,em);B(x+.3*k,y+.2*k,z-.15*k,.22*k,.03,.22*k,ec,em);
 if(mood=='evil'){B(x,y+.2*k,z+.42*k,.8*k,.03,.14*k,'#3a0808');B(x-.42*k,y+.2*k,z+.32*k,.14*k,.03,.14*k,'#3a0808');B(x+.42*k,y+.2*k,z+.32*k,.14*k,.03,.14*k,'#3a0808')}else B(x,y+.2*k,z+.4*k,.4*k,.03,.08*k,'#16161c')}
function tv(x,y,z,T,o={}){B(x,0,z,5,y,1.4,'#5a3a22');B(x,y,z,4.4,2.8,.8,'#151515');
 const on=o.on,c=on?(noise1(T*40)>0?'#dcdce6':'#8a8a98'):'#0a0a0c';B(x,y+.2,z+.41,4,2.4,.02,c,on?1.3:0);
 if(on)for(let i=0;i<5;i++)B(x,y+.4+hash(Math.floor(T*20)+i)*2,z+.43,4,.08,.02,'#ffffff',1.6);
 if(o.plug){B(x+2,0,z+.8,.12,.06,1.2,'#111');B(x+2.4,0,z+1.6,.5,.25,.3,'#e8e8e8')}}
function socket(x,y,z){B(x,y,z,.7,.7,.1,'#f2f2f2');B(x-.15,y+.3,z+.06,.1,.1,.04,'#222');B(x+.15,y+.3,z+.06,.1,.1,.04,'#222')}
function clothesline(x,z,T,o={}){B(x-7,0,z,.3,6.5,.3,'#5a3a1a');B(x+7,0,z,.3,6.5,.3,'#5a3a1a');B(x,6.3,z,14,.06,.06,'#ddd');
 const cl=[['#d84a4a',-4.5],['#3a8ad6',-2],['#e8c040',4.5]];cl.forEach(([c,dx],i)=>{const m=chain(M.T(x+dx,6.3,z),M.RX(sin(T*1.2+i)*.04));BM(chain(m,M.T(0,-1.1,0)),1.6,2,.1,c)});
 if(!o.missing){const sw=o.wave?sin(T*5)*.5:sin(T*1.4)*.05;const m=chain(M.T(x+1.2,6.3,z),M.RX(o.alive?sin(T*3)*.15:0));BM(chain(m,M.T(0,-1.3,0)),2,2.4,.12,'#f2f2f2',.1);
  BM(chain(m,M.T(-1.3,-.6,0),M.RZ(-.4)),.6,1.2,.12,'#f2f2f2',.1);BM(chain(m,M.T(1.1,-.3,0),M.RZ(.9+sw),M.T(.3,-.5,0)),.6,1.3,.12,'#f2f2f2',.1)}}
function prints(x0,z0,x1,z1,n,col='#1a2a4a',em=0){for(let i=0;i<n;i++){const u=i/(n-1),x=lerp(x0,x1,u)+(i%2?.35:-.35),z=lerp(z0,z1,u);B(x,0,z,.45,.04,.8,col,em)}}
function tent(x,z,o={}){const m=chain(M.T(x,0,z));BM(chain(m,M.T(-1.3,1.6,0),M.RZ(.68)),.2,4.2,5,o.col||'#c8602a');BM(chain(m,M.T(1.3,1.6,0),M.RZ(-.68)),.2,4.2,5,o.col||'#b05020');BM(chain(m,M.T(0,1.2,2.45)),1.6,2.4,.05,'#2a1a10')}
function snowField(){B(0,-.5,-20,140,.5,140,'#dfe6ee');for(let i=0;i<9;i++){const x=-40+i*10,s=14+hash(i)*10;R.box(chain(M.T(x,0,-70-hash(i+3)*20),M.RY(.78),M.S(s,s*1.4,s)),i%2?'#e8eef6':'#c8d2e0')}
 for(let i=0;i<10;i++){const x=-30+hash(i)*60,z=-15-hash(i+2)*30;B(x,0,z,.6,3,.6,'#2a1a10');B(x,2.5,z,2.6,3,2.6,'#2a4a3a');B(x,4.6,z,1.6,2,1.6,'#2a4a3a')}}
function monitorRoom(T,o={}){room({W:16,D:14,H:9,wall:'#4a564a',wall2:'#3e4a3e',floor:'#3a3a3a'});B(0,0,-5,8,2.6,2,'#3a2a1a');
 for(let i=0;i<3;i++){B(-2.6+i*2.6,2.6,-5.4,2.2,1.6,.4,'#111');B(-2.6+i*2.6,2.8,-5.18,1.9,1.3,.02,i==1&&o.hi?'#c8d8ff':'#6a8aa8',1.2)}bulb(0,8,-2,1,'#e8ffe8')}
// ===== 2026-12-03: TAJRIBA "detektiv jumboq" (3D) yordamchilari =====
function chest(x,z,ry=0){const m=chain(M.T(x,0,z),M.RY(ry));BM(chain(m,M.T(0,.8,0)),3,1.6,1.8,'#7a4a22');BM(chain(m,M.T(0,1.75,0)),3.1,.4,1.9,'#5a3418');BM(chain(m,M.T(0,1.2,.92)),.4,.5,.1,'#e8c040',.4)}
function countRing(u,y=360){const n=Math.max(1,5-Math.floor(u*5));const fr=1-(u*5%1);ctx.save();ctx.translate(W2/2,y);ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fill();ctx.beginPath();ctx.arc(0,0,130,-PI/2,-PI/2+PI*2*fr);ctx.lineWidth=20;ctx.strokeStyle=n>2?'#ffd23a':'#ff3b4a';ctx.stroke();txt(String(n),0,6,150,'#fff',12);ctx.restore()}
function suspects(T,u,names,sel){const a=ease(clamp(u*3,0,1));ctx.save();ctx.globalAlpha=a;names.forEach((nm,i)=>{const x=W2/2+(i-1)*225,y=1080;pill(x,y,205,70,sel===i?'#ff1744':'rgba(0,0,0,.7)');fitTxt(nm,x,y+2,32,185,'#fff',0)});ctx.restore()}
function calCard(T,u){const s=ease(clamp(u*3,0,1));if(s<=0)return;ctx.save();ctx.translate(W2/2,430);ctx.scale(.6+.4*s,.6+.4*s);ctx.globalAlpha=s;ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=30;ctx.fillStyle='#fff';ctx.fillRect(-270,-230,540,470);ctx.shadowBlur=0;ctx.fillStyle='#e8434f';ctx.fillRect(-270,-230,540,80);txt('SENTABR',0,-190,48,'#fff',0);
 for(let d=1;d<=31;d++){const c=(d-1)%7,r=Math.floor((d-1)/7);const x=-225+c*75,y=-110+r*72;if(d==31){if(u>.35){txt('31',x,y,40,'#bbb',0);ctx.lineWidth=10;ctx.strokeStyle='#ff1744';ctx.beginPath();ctx.moveTo(x-30,y-30);ctx.lineTo(x+30,y+30);ctx.moveTo(x+30,y-30);ctx.lineTo(x-30,y+30);ctx.stroke()}}else txt(String(d),x,y,36,d==30?'#e8434f':'#2a2a3a',0)}ctx.restore()}
