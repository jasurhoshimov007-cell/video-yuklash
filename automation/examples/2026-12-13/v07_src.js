// GILAM — onam: yarim tunda hovlida gilam qoqma; gilam ortidan yo'tal, inson shaklida bo'rtiq, qo'l kaltakni tortib oladi; naqshlar orasida yuz
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.012,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#ffe0a0',lampPos:[2,8,4]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,8,4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#f0e4d0',fogD:.006,amb:'#c8c0b0',sun:'#fff0d8'});
const KIDP={...KID,shirt:'#2f7de1'};
function rug(T,o={}){B(-5,0,-4,.35,7.4,.35,'#5a3a1a');B(5,0,-4,.35,7.4,.35,'#5a3a1a');B(0,7.2,-4,10.4,.12,.12,'#ccc');
 const hit=o.hit?Math.max(0,sin(T*14))*.15:0;const m=chain(M.T(0,4.2,-4),M.RX(hit*.3));
 BM(chain(m),8,6,.18,'#9a1e2a');BM(chain(m,M.T(0,0,.1)),6.6,4.6,.02,'#e0a838');BM(chain(m,M.T(0,0,.12)),5.4,3.4,.02,'#2a3a7a');
 for(let i=0;i<6;i++)for(let j=0;j<4;j++)BM(chain(m,M.T(-2.2+i*.88,-1.2+j*.8,.14)),.36,.36,.02,(i+j)%2?'#e0a838':'#c83a3a');
 for(let i=0;i<9;i++)BM(chain(m,M.T(-3.6+i*.9,-3.1,0)),.12,.5,.12,'#e8d8b0');
 if(o.bulge){const b=o.bulge;BM(chain(m,M.T(.6,.4,.12+b*.5)),1.6,3.6,b,'#9a1e2a');BM(chain(m,M.T(.6,2.2,.12+b*.6)),1.1,1.1,b*1.1,'#9a1e2a')}
 if(o.face){const k=o.face;BM(chain(m,M.T(-.4,.4,.15)),1.6,1.9,.02,'#d8c8b0');for(const sx of[-.35,.35])BM(chain(m,M.T(-.4+sx,.7,.17)),.3,.22,.02,'#ff2020',1.4*k);BM(chain(m,M.T(-.4,-.1,.17)),.7,.14,.02,'#1a0808')}}
function arm(T,u){const m=chain(M.T(4.4,3.6,-3.8),M.RY(-.3),M.RZ(-1.2+u*.4));BM(chain(m,M.T(0,-1.2,0)),.4,2.6,.4,'#1a1a1e');BM(chain(m,M.T(0,-2.6,0)),.5,.4,.5,'#2a2a2e');for(let i=0;i<4;i++)BM(chain(m,M.T(-.18+i*.12,-3.1,0)),.08,.7,.08,'#1a1a1e')}
function stick(x,y,z,r){BM(chain(M.T(x,y,z),M.RZ(r)),.16,3.2,.16,'#c89a5a');BM(chain(M.T(x,y,z),M.RZ(r),M.T(0,1.8,0)),.9,.6,.12,'#c89a5a')}
function scene(T,o={}){yard({},T);streetLamp(9,4,1);rug(T,o)}
function kid(T,f,o={}){C(KIDP,{x:o.x===undefined?2.4:o.x,z:o.z===undefined?2:o.z,yaw:o.yaw===undefined?PI*.92:o.yaw,scale:.62,face:f,aR:o.aR===undefined?-2.6:o.aR,aL:o.aL||0,...(o.walk?walk(T,5,.4):{})},T);if(o.stick!==false)stick(o.x===undefined?2.2:o.x-.2,4.2,(o.z===undefined?2:o.z)-.6,.5)}
const CAM=[[[4,5.6,13],[0,3.8,-3],48],[[3.4,5.4,11.6],[0,3.8,-3],44]];
const S=[
 [{noSplit:1,cam:CAM,env:NB,draw:(T,u)=>{scene(T,{hit:1});kid(T,'happy',{x:2.6,z:2.6,yaw:PI*.75});C(ONA,{x:-2.6,z:0,yaw:.7,scale:.85,face:'angry',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','YARIM TUNDA GILAM QOQMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'thud']]}],
 [{noSplit:1,cam:[[[-6,5,12],[0,4,-4],46],[[-4,5,11],[0,4,-4],42]],env:MORN,draw:(T,u)=>{scene(T);C(ONA,{x:-3,z:-1.8,yaw:.2,scale:.85,face:'happy',aR:-2.8,aL:-2.8},T)},ov:(T,u)=>bigTxt('BAYRAM OLDIDAN 🎉',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[8,5,10],[0,3.6,-3],46],[[7,5,9],[0,3.6,-3],42]],env:NB,draw:(T,u)=>{scene(T);kid(T,'happy',{x:lerp(8,3,u),z:3,walk:1,yaw:-PI/2-.3})},ov:(T,u)=>bigTxt('KECHASI QOQAY DEDIM...',230,'#ffe14d',u,60),sfx:[[0,'step'],[.5,'step']]}],
 [{noSplit:1,cam:CAM,env:NB,draw:(T,u)=>{scene(T,{hit:1});kid(T,'happy')},ov:(T,u)=>subPill(T,u),sfx:[[0,'thud'],[.3,'thud'],[.6,'thud']]}],
 [{noSplit:1,cam:[[[1.6,4.4,5],[0,4,-4],44],[[1.4,4.2,4],[0,4,-4],38]],env:NB,shake:.015,draw:(T,u)=>{scene(T);kid(T,'shock',{x:2.6,z:1.6})},ov:(T,u)=>bigTxt('GILAM ORTIDAN YO‘TAL!',230,'#ff2a2a',u,62),sfx:[[0,'thud'],[.3,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-3,4.6,5.4],[0,4,-4],42],[[-2.4,4.4,4.4],[0,4,-4],36]],env:NB,shake:.02,draw:(T,u)=>{scene(T,{bulge:ease(clamp(u*2,0,1))*.9})},ov:(T,u)=>bigTxt('ODAM SHAKLIDA BO‘RTIQ!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.5:0,sfx:[[0,'stinger'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[5,4.4,6],[1,4,-3],42],[[4.4,4.2,5],[1,4,-3],36]],env:RED,shake:.02,draw:(T,u)=>{scene(T,{bulge:.9+u*.5});kid(T,'scared',{x:3.2,z:-.6,yaw:-PI*.8,aR:-1,aL:-1})},ov:(T,u)=>bigTxt('U MENGA QARAB EGILDI...',230,'#ffffff',u,58),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[7,4.4,6],[3.4,3.4,-2],42],[[6.4,4,5],[3.4,3.4,-2],36]],env:RED,shake:.03,draw:(T,u)=>{scene(T,{bulge:1.2});arm(T,ease(clamp(u*2,0,1)));kid(T,'shock',{x:3.8,z:2.4,stick:false,aR:-2.4,aL:-2.4});stick(4.6,2.2+u*1.4,-3.2,-.6)},ov:(T,u)=>bigTxt('QO‘L KALTAKNI TORTIB OLDI!',230,'#ff2a2a',u,56),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:CAM,env:MORN,draw:(T,u)=>{scene(T);kid(T,'scared',{stick:false})},ov:(T,u)=>bigTxt('ERTALAB QARASAM...',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[0,4.6,3.6],[-.4,4.4,-4],42],[[-.2,4.6,2.4],[-.4,4.6,-4],34]],env:(T)=>RED(T,{lampPos:[0,6,4]}),shake:.02,draw:(T,u)=>{scene(T,{face:1})},ov:(T,u)=>bigTxt('NAQSHLAR ORASIDA YUZ!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[0,4.6,6],[-.4,4.4,-4],42],[[0,4.6,5.6],[-.4,4.4,-4],40]],env:RED,draw:(T,u)=>{scene(T,{face:1})},ov:(T,u)=>ctaEnd(T,u,0,'Gilam qoqmoqchi bo‘lsangiz','Qoqmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[0,4.6,5.6],[-.4,4.4,-4],40],[[0,4.6,5.5],[-.4,4.4,-4],39]],env:RED,draw:(T,u)=>{scene(T,{face:1})},ov:(T,u)=>ctaEnd(T,u,1,'Gilam qoqmoqchi bo‘lsangiz','Qoqmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
