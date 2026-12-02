// TUT TAGIDA UXLAMA — dadam: uxlama; tepada ikki ko'z, ko'rpa daraxt uchida, ichida nafas
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.014,amb:'#6a74a4',sun:'#8a98c8',lamp:'#c0d0ff',lampPos:[4,6,2]},o));
const DAY=(T)=>E('day',{fog:'#cfe4f0',fogD:.008});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.018,amb:'#8a3a42',sun:'#b04850',lampPos:[2,12,4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const TX=4,TZ=-6;
function y2(T,o={}){yard({dark:!o.day},T);tut(TX,TZ,T,{eyes:o.eyes,bundle:o.bundle,breath:o.breath,shake:o.shake});sori(-8,-4,{});if(o.mat!==false&&!o.bundle)kurpacha(TX,TZ+3,0,'#c43a6a')}
function family(T,f){C({...DADA},{x:-9.4,y:1.9+1.6,z:-4,yaw:PI,lean:-PI/2,scale:.6,face:f||'sleep'},T);C({...ONA},{x:-7,y:1.9+1.6,z:-4,yaw:PI,lean:-PI/2,scale:.6,face:f||'sleep'},T)}
function kidLie(T,f){C(KID,{x:TX,y:1.0,z:TZ+4.5,yaw:PI,lean:-PI/2,scale:.6,face:f||'calm'},T)}
const S=[
 [{noSplit:1,cam:[[[0,5,12],[2,5,-5],52],[[.5,4.6,9],[2.5,5.4,-5],46]],env:NB,draw:(T,u)=>{y2(T,{});C(DADA,{x:-1,z:0,yaw:.4,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:1.6,z:1.4,yaw:-.3,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['DADAM AYTARDI:','TUNDA TUT TAGIDA UXLAMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-3,6,6],[-8,2,-4],46],[[-4,5.4,4.5],[-8,2,-4],42]],env:NB,draw:(T,u)=>{y2(T,{});family(T)},ov:(T,u)=>bigTxt('YOZ. HAMMA SO‘RIDA YOTARDI',230,'#ffffff',u,60),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[6,5,7],[TX,1.5,TZ+3],46],[[5.4,4.6,6],[TX,1.5,TZ+3],42]],env:NB,draw:(T,u)=>{y2(T,{});C(KID,{x:TX+1.6,z:TZ+4.4,yaw:-.8,scale:.65,face:'happy'},T)},ov:(T,u)=>bigTxt('MEN ESA — TUT TAGIGA',230,'#ffe14d',u,66),sfx:[[0,'thud']]}],
 [{noSplit:1,cam:[[[TX+2.6,7.4,TZ+11],[TX,1.4,TZ+3.6],48],[[TX+2.2,7,TZ+10],[TX,1.4,TZ+3.6],44]],env:NB,draw:(T,u)=>{y2(T,{});kidLie(T,'calm')},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{cam:[[[TX+1,2.4,TZ+6],[TX,9,TZ],60],[[TX+.6,2.2,TZ+5],[TX,9.5,TZ],54]],env:NB,shake:.04,draw:(T,u)=>{y2(T,{shake:1});kidLie(T,'scared')},ov:(T,u)=>bigTxt('SHOXLAR QIMIRLADI...',230,'#ffffff',u,72),sfx:[[0,'slide'],[.4,'slide'],[.7,'heart']]}],
 [{noSplit:1,cam:[[[TX,4,TZ+8],[TX,9.4,TZ+3.4],50],[[TX,4.6,TZ+6.5],[TX,9.4,TZ+3.4],40]],env:NB,draw:(T,u)=>y2(T,{eyes:1}),ov:(T,u)=>bigTxt('TEPADA IKKITA KO‘Z 👀',230,'#ff2a2a',u,74),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[TX+2,8,TZ+10.5],[TX,1,TZ+4],46],[[TX+1.6,7.4,TZ+9.6],[TX,1,TZ+4],42]],env:NB,draw:(T,u)=>{y2(T,{eyes:1});kidLie(T,'sleep')},ov:(T,u)=>bigTxt('MUSHUK BO‘LSA KERAK...',230,'#ffffff',u,66),sfx:[[0,'heart'],[.5,'heart']]}],
 [{at:0,cam:[[[2,5,10],[TX,2,TZ+3],46],[[2.5,4.6,8.5],[TX,2,TZ+3],42]],env:DAY,draw:(T,u)=>{y2(T,{day:1,mat:false});B(TX,0,TZ+3,6,.12,1.6,'#6a5a48');C(KID,{x:TX-1.5,z:TZ+5,yaw:.3,scale:.65,face:'shock'},T);C(DADA,{x:TX+2,z:TZ+5.4,yaw:-.4,scale:.9,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB KO‘RPAM YO‘Q!',230,'#ffffff',u,70),sfx:[[0,'whoosh']]},
  {at:.42,cam:[[[TX-3,4,TZ+12],[TX+1.2,12,TZ],52],[[TX-2.4,4.2,TZ+10.5],[TX+1.2,12.8,TZ],46]],env:DAY,draw:(T,u)=>{y2(T,{day:1,bundle:1});C(KID,{x:TX-1.5,z:TZ+5,yaw:PI-.2,scale:.65,face:'shock',headPitch:-.6},T);C(DADA,{x:TX+2,z:TZ+5.4,yaw:PI+.3,scale:.9,face:'scared',headPitch:-.5},T)},ov:(T,u)=>bigTxt('TUTNING ENG UCHIDA!',230,'#ffe14d',u,72),sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[TX+5,12,TZ+7],[TX+1.4,14.6,TZ],44],[[TX+4.2,12.4,TZ+6],[TX+1.4,14.6,TZ],38]],env:RED,shake:.05,draw:(T,u)=>y2(T,{bundle:1,breath:1}),ov:(T,u)=>bigTxt('ICHIDA KIMDIR NAFAS OLARDI',230,'#ff2a2a',u,60),flash:(u)=>u<.06?.5:0,sfx:[[0,'stinger'],[.3,'heart'],[.6,'drone']]}],
 [{noSplit:1,cam:[[[TX+5.8,11.6,TZ+8.6],[TX+1.4,13.8,TZ],48],[[TX+5.4,11.7,TZ+8],[TX+1.4,13.8,TZ],44]],env:RED,draw:(T,u)=>y2(T,{bundle:1,breath:1,eyes:1}),ov:(T,u)=>ctaEnd(T,u,0,'Tut tagida uxlamoqchi bo‘lsangiz','Uxlamasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[TX+5.4,11.7,TZ+8],[TX+1.4,13.8,TZ],44],[[TX+5.2,11.8,TZ+7.7],[TX+1.4,13.8,TZ],42]],env:RED,draw:(T,u)=>y2(T,{bundle:1,breath:1,eyes:1}),ov:(T,u)=>ctaEnd(T,u,1,'Tut tagida uxlamoqchi bo‘lsangiz','Uxlamasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72});build(TIMINGDATA,S,{tail:1.5});
