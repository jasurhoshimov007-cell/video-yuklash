// ARAVACHA — hamshira: tunda bo'sh aravachaga o'tirma; aravacha o'zi yurdi, oxirgi palata, karavotda men yotardim
const NB=(T,o={})=>E('nightCold',Object.assign({fog:'#0e1a24',fogD:.016,amb:'#5a7084',sun:'#8aa0b8',lamp:'#d8f0ff',lampPos:[0,8.5,0]},o));
const RED=(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[0,8,-44],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const NURSE={...LK.mom,shirt:'#f4f6f8',dress:'#e2eaf0',hatCol:'#ffffff',shoes:'#e8e8e8'};
const BOBOB={...BOBO,coat:'#8aa6c8',belt:'#6a86a8'};
function wchair(x,z,ry,T,o={}){const m=chain(M.T(x,0,z),M.RY(ry));const sp=o.move?T*6:0;
 for(const sx of[-1.15,1.15]){BM(chain(m,M.T(sx,1.4,0),M.RX(sp)),.2,2.8,2.8,'#2a2a30');BM(chain(m,M.T(sx,1.4,0),M.RX(sp+.78)),.22,2.6,.25,'#9aa0aa',.2);BM(chain(m,M.T(sx*.9,.35,1.4)),.25,.7,.7,'#1a1a1a')}
 BM(chain(m,M.T(0,1.7,.2)),2.2,.25,2,'#2a3a5a');BM(chain(m,M.T(0,3,-.8)),2.2,2.6,.2,'#2a3a5a');for(const sx of[-1.05,1.05])BM(chain(m,M.T(sx,2.5,.1)),.15,.15,1.9,'#9aa0aa',.2);
 BM(chain(m,M.T(0,4.1,-1.1)),2.4,.12,.12,'#9aa0aa',.2);BM(chain(m,M.T(0,.8,1.6)),1.8,.15,.6,'#9aa0aa',.2)}
function hosp(T,o={}){corridor({L:60,wall:'#b8c8c4',floor:'#7a8a8a',door:'#6a8aa0',flick:o.flick,endDoor:false},T);B(0,0,-50,12,10,.5,'#b8c8c4');door(0,-49.6,0,o.open||0,'#8a2a2a',3.4,7);
 B(0,7.6,-49.3,3,.9,.2,'#f2f2f2',.3);for(let z=2;z>-46;z-=12)B(-5.6,4.8,z-2,.1,1.4,2.6,'#e8f0ff',.25)}
function ward(T,o={}){room({W:20,D:18,H:10,wall:'#c8d8d4',wall2:'#b8c8c4',floor:'#8a9a9a'});bed(3,-3,0,o.bc||'#a8c0d8');B(-4,0,-8,2.4,3,1.4,'#d8d8d8');B(-4,3,-8,.6,.8,.6,'#3a8ad6',.5);
 B(7.5,0,-6,.15,7,.15,'#aaa');B(7.5,6.4,-6,.8,1,.3,'#e8f4ff',.4);bulb(0,8.6,-2,o.lit===undefined?1:o.lit,'#e8f4ff')}
const sitb=(L,T,o={})=>C(L,Object.assign({x:3,z:-4,y:1.9,yaw:0,sit:1,scale:.65,face:'calm'},o),T);
const lie=(L,T,o={})=>C(L,Object.assign({x:3,z:-1.2,y:1.75,yaw:0,lean:-PI/2,scale:.65,face:'sleep'},o),T);
const S=[
 [{noSplit:1,cam:[[[-3,5,12],[0,3,-6],50],[[-2,4.6,9],[0,3,-6],44]],env:(T)=>NB(T),draw:(T,u)=>{hosp(T);wchair(1.5,-6,.3,T);C(NURSE,{x:-2.6,z:-1,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:1.4,z:2,yaw:-.4,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['HAMSHIRA AYTDI:','ARAVACHAGA O‘TIRMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-1,5.6,10],[2,2.6,-3],46],[[0,5.2,8],[2,2.6,-3],40]],env:(T)=>NB(T,{lampPos:[0,8.5,-2]}),draw:(T,u)=>{ward(T);sitb(BOBOB,T,{scale:.85,face:'sleep'});chair(-1.6,1,.6);C(KID,{x:-1.6,z:1,yaw:.6,scale:.65,sit:1,face:'calm'},T)},ov:(T,u)=>bigTxt('BOBOMNING YONIDA TUNADIM',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[0,5,8],[0,2.4,-12],46],[[0,4.4,2],[0,2,-12],40]],env:(T)=>NB(T),draw:(T,u)=>{hosp(T,{flick:1});wchair(0,-12,0,T)},ov:(T,u)=>bigTxt('KORIDORDA BO‘SH ARAVACHA',230,'#ffe14d',u,58),sfx:[[0,'whoosh'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[3,4.6,0],[0,2.4,-12],44],[[2.4,4.2,-3],[0,2.4,-12],40]],env:(T)=>NB(T),draw:(T,u)=>{hosp(T,{flick:1});wchair(0,-12,0,T);C(KID,{x:0,z:lerp(-4,-8,u),yaw:PI,scale:.65,face:'calm',...walk(T)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'step'],[.4,'step']]}],
 [{noSplit:1,cam:[[[2.4,4.4,-6],[0,2.6,-12],42],[[1.6,4,-8],[0,2.6,-12],36]],env:(T)=>NB(T),draw:(T,u)=>{hosp(T,{flick:1});wchair(0,-12,0,T);C(KID,{x:0,z:-11.8,y:.9,yaw:0,scale:.65,sit:1,face:u>.5?'sleep':'calm'},T)},ov:(T,u)=>bigTxt('KO‘ZIMNI YUMDIM...',230,'#ffffff',u,66),sfx:[[0,'whoosh'],[.6,'drone']]}],
 [{noSplit:1,cam:[[[2.6,4.6,-8],[0,2.4,-20],44],[[2.6,4.6,-26],[0,2.4,-38],44]],env:(T)=>NB(T),draw:(T,u)=>{const z=lerp(-12,-36,u);hosp(T,{flick:1});wchair(0,z,0,T,{move:1});C(KID,{x:0,z:z+.2,y:.9,yaw:0,scale:.65,sit:1,face:'sleep'},T)},ov:(T,u)=>bigTxt('ARAVACHA O‘ZI YURDI!',230,'#ff2a2a',u,62),sfx:[[0,'slide'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[3,5,-34],[0,3.4,-50],46],[[2,4.6,-38],[0,3.4,-50],40]],env:RED,draw:(T,u)=>{hosp(T,{flick:1,open:ease(ramp(u,.3,.8))});wchair(0,-44,0,T);C(KID,{x:0,z:-43.8,y:.9,yaw:0,scale:.65,sit:1,face:'shock'},T)},ov:(T,u)=>bigTxt('OXIRGI PALATA. ESHIK OCHILDI',230,'#ff2a2a',u,54),sfx:[[0,'stinger'],[.35,'door']]}],
 [{noSplit:1,cam:[[[-1,5.6,8],[3,3,-4],44],[[0,5.2,6],[3,3,-4],38]],env:(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[0,8,-2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'}),draw:(T,u)=>{ward(T,{lit:0,bc:'#5a6a7a'});sitb(KID,T,{yaw:PI,face:'calm',headYaw:-2.2*ease(ramp(u,.5,.9))})},ov:(T,u)=>bigTxt('KARAVOTDA KIMDIR YOTARDI',230,'#ffffff',u,56),sfx:[[0,'heart'],[.55,'knock']]}],
 [{at:0,cam:[[[3,4.6,6],[3,3.6,-4],40],[[3,4.4,3],[3,3.6,-4],32]],env:(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[2,8,-2],lamp:'#c02828'}),shake:.04,draw:(T,u)=>{ward(T,{lit:0,bc:'#5a6a7a'});sitb(KID,T,{face:'evil'})},ov:(T,u)=>bigTxt('BU MEN EDIM!',230,'#ff2a2a',u,90),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[3,4.4,3],[3,3.6,-4],32],[[3,4.5,3.6],[3,3.6,-4],34]],env:(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[2,8,-2],lamp:'#c02828'}),draw:(T,u)=>{ward(T,{lit:0,bc:'#5a6a7a'});sitb(KID,T,{face:'evil'})},ov:(T,u)=>ctaEnd(T,u,0,'Aravachaga o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[3,4.5,3.6],[3,3.6,-4],34],[[3,4.5,3.9],[3,3.6,-4],35]],env:(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[2,8,-2],lamp:'#c02828'}),draw:(T,u)=>{ward(T,{lit:0,bc:'#5a6a7a'});sitb(KID,T,{face:'evil'})},ov:(T,u)=>ctaEnd(T,u,1,'Aravachaga o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
