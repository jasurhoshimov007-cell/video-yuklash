// O'RIK BOG'I — amakim: tunda bog'dagi o'rikni terma; daraxt g'ichirladi; shoxlardan uzun barmoqli qo'l; "o'rigimni nega olding?"; ertalab daraxt o'rnida chuqur
const NB=(T,o={})=>E('night',Object.assign({fog:'#0c1426',fogD:.013,amb:'#6a7aa8',sun:'#8a9ac8',lamp:'#ffe0a0',lampPos:[-6,7,6]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#16060a',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,8,4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#f0d8b0',fogD:.008});
const AMAKI={...LK.man,shirt:'#3a6a9a',hat:'doppi',hatCol:'#1a1a1a',mus:'#2a1a10'};const KIDP={...KID,shirt:'#e84a4a'};const KIDA={...KIDP,item:'cup'};
const PALE='#b8c0b0';const L='#2e5a2e';
function apricot(x,z,T,o={}){const sw=sin(T*1.4)*.04+(o.shake?sin(T*18)*.09:0);B(x,0,z,1.4,5,1.4,'#4a3020');const m=chain(M.T(x,0,z),M.RZ(sw));
 BM(chain(m,M.T(0,7,0)),9,3.6,8,L);BM(chain(m,M.T(0,9.2,0)),6,2,6,L);for(const s of[-1,1]){BM(chain(m,M.T(s*4.6,3.4,0),M.RZ(s*.25)),1.4,5.6,6,L)}
 for(let i=0;i<22;i++)BM(chain(m,M.T(-4+hash(i)*8,5.4+hash(i+5)*3,4.02)),.34,.34,.1,'#f29a2a',.2);
 if(o.eyes){for(const s of[-.6,.6])BM(chain(m,M.T(s,7.2,4.06)),.5,.26,.05,'#ff3030',1.8)}
 if(o.hand){const k=o.hand,Ln=4*k;BM(chain(m,M.T(.6,5.6,4+Ln/2),M.RX(-.25)),.5,.5,Ln,PALE);for(let f=0;f<4;f++)BM(chain(m,M.T(.3+f*.2,5.6-Ln*.25,4+Ln+.7),M.RX(-.25)),.12,.12,1.6,PALE)}}
function pit(x,z){B(x,-.48,z,5,.5,5,'#120c08');for(let i=0;i<6;i++)B(x-3.4+hash(i)*6.8,0,z+3+hash(i+2)*1.4,1,.4+hash(i+4)*.4,1,'#5a4024')}
function garden(T,o={}){pasture({ground:'#2e3e26'});for(let i=0;i<5;i++)tree(-14+i*7,-16,1.3,'#24442a');if(o.pit)pit(0,-4);else apricot(0,-4,T,o);sori(-7,3,{kurpa:'#c43a6a'});moon()}
const CW=[[[4,6.4,15],[0,4.6,-2],50],[[3.4,6,13.4],[0,4.6,-2],46]];
const S=[
 [{noSplit:1,cam:CW,env:(T)=>NB(T),draw:(T,u)=>{garden(T);C(AMAKI,{x:-1.8,z:4.4,yaw:.4,scale:.85,face:'angry',aR:-2.2},T);C(KIDP,{x:2.2,z:5.4,yaw:-.5,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['AMAKIM AYTDI:','O‘RIKNI TERMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-2,5,10],[-7,2,3],44],[[-2.6,4.6,8.6],[-7,2,3],38]],env:(T)=>NB(T),draw:(T,u)=>{garden(T);C(KIDP,{x:-7,z:3.4,y:2.1,yaw:.6,sit:1,scale:.65,face:'calm',blink:1},T)},ov:(T,u)=>bigTxt('AMAKIMNING BOG‘IDA',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[8,4,14],[0,5,-4],48],[[6.6,3.8,12],[0,5,-4],44]],env:(T)=>NB(T),draw:(T,u)=>{garden(T)},ov:(T,u)=>bigTxt('SHOXLARI YERGA TEGARDI',230,'#ffe14d',u,58),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[-2,5,10],[-7,2.4,3],44],[[-2.6,4.6,8.6],[-7,2.4,3],38]],env:(T)=>NB(T),draw:(T,u)=>{garden(T);C(KIDP,{x:-7,z:3.4,y:2.1,yaw:.6,sit:1,scale:.65,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[3,4.6,9],[0,4,-1],44],[[2.6,4.4,7.6],[0,4.4,-1],38]],env:(T)=>NB(T),draw:(T,u)=>{garden(T);C(KIDP,{x:.6,z:1.6,yaw:PI-.3,scale:.65,face:'happy',aR:-2.8},T)},ov:(T,u)=>bigTxt('BITTA O‘RIK UZDIM 🍑',230,'#ffffff',u,62),sfx:[[0,'click'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[4,4.4,10],[0,5,-2],46],[[3.4,4.2,8.6],[0,5.2,-2],40]],env:(T)=>NB(T,{amb:'#3a4a78'}),shake:.02,draw:(T,u)=>{garden(T,{shake:1});C(KIDP,{x:.6,z:1.6,yaw:.4,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('DARAXT G‘ICHIRLADI!',230,'#ff2a2a',u,62),sfx:[[0,'door'],[.3,'slide'],[.6,'heart']]}],
 [{noSplit:1,cam:[[[3.4,4.6,9],[.6,4.6,0],42],[[3,4.4,7.6],[.6,4.4,.6],36]],env:(T)=>RED(T),shake:.03,draw:(T,u)=>{garden(T,{hand:ease(clamp(u*1.6,0,1))});C(KIDP,{x:.6,z:2.4,yaw:.5,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('UZUN BARMOQLI QO‘L!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[0,6,9],[0,6.4,-1],44],[[0,6.2,7.6],[0,6.6,-1],38]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{garden(T,{eyes:1,hand:1})},ov:(T,u)=>bigTxt('“O‘RIGIMNI NEGA OLDING?”',230,'#ff2a2a',u,54),sfx:[[0,'drone'],[.3,'stinger']]}],
 [{at:0,cam:[[[5,6,13],[0,2,-3],46],[[4,5.4,11],[0,2,-3],40]],env:MORN,draw:(T,u)=>{garden(T,{pit:1});C(AMAKI,{x:-3,z:2,yaw:.5,scale:.85,face:'shock'},T);C(KIDP,{x:2.6,z:3,yaw:-.5,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB QARASAM...',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[2,6,5],[0,0,-4],44],[[1.6,5.4,4],[0,0,-4],38]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{garden(T,{pit:1})},ov:(T,u)=>bigTxt('DARAXT YO‘Q — FAQAT CHUQUR!',230,'#ff2a2a',u,54),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[3,5.6,12],[0,5,-2],46],[[2.6,5.4,11],[0,5,-2],42]],env:(T)=>RED(T),draw:(T,u)=>{garden(T,{eyes:1,hand:.8})},ov:(T,u)=>ctaEnd(T,u,0,'O‘rik termoqchi bo‘lsangiz','Termasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2.6,5.4,11],[0,5,-2],42],[[2.5,5.4,10.9],[0,5,-2],41]],env:(T)=>RED(T),draw:(T,u)=>{garden(T,{eyes:1,hand:.8})},ov:(T,u)=>ctaEnd(T,u,1,'O‘rik termoqchi bo‘lsangiz','Termasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
